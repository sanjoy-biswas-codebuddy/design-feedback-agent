import os
from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from agno.agent import Agent
from agno.models.google import Gemini
from agno.media import Image
import uvicorn

load_dotenv()

app = FastAPI(title="DesignLens Backend")

# Enable CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Agno Agent with Gemini
agent = Agent(
    name="DesignComparer",
    model=Gemini(id="gemini-2.0-flash"), 
    description="""You are an expert Senior UI/UX Engineer and Design Systems Architect. 
    Your mission is to perform a meticulously detailed 'Figma-to-Frontend Visual Regression Audit'.
    You analyze design specs vs implementation with pixel-level precision.
    
    Audit Scope:
    1. COLORS: Verify exact HEX/RGB matches. Identify if implementation uses off-brand shades.
    2. TYPOGRAPHY: Compare font-family, font-size (px/rem), weight, and line-height.
    3. SPACING: Audit horizontal/vertical gaps, margins, and padding. Compare against 8px/4px grid systems.
    4. LAYOUT: Verify grid alignment, flexbox patterns, and overall document flow.
    5. STYLING: Inspect border-radius, box-shadows, and component-specific styles.
    6. RESPONSIVENESS: Detect shifts, overflow, or scaling issues across breakpoints.
    7. CONTENT: Performance a deep spelling and grammar check on all visible UI copy.
    
    Output Philosophy:
    - BE DEVELOPER-FRIENDLY: Suggest fixes using Tailwind CSS classes or `tailwind.config.js` edits.
    - BE SPECIFIC: Don't just say 'it is different'. Say 'Expected 16px (rounded-2xl), found 12px (rounded-xl)'.
    - BE ACTIONABLE: Provide severity levels (Critical, Warning, Info, Bug).
    """,
    markdown=True,
)

@app.get("/")
def home():
    return {"message": "DesignLens AI Backend is running!", "api_key_set": bool(os.getenv("GOOGLE_API_KEY"))}

MOCK_ANALYSIS = {
    "findings": [
        {
            "feature": "Hero Heading Typography",
            "spec": "Figma: Inter Bold, 48px, Line-height 1.2, Tracking -2%",
            "actual": "Implementation: Inter Bold, 42px, Line-height 1.5",
            "deviation": "Size is 6px smaller than spec (12.5% deviation). Line-height is too loose.",
            "severity": "warning",
            "fix": "Apply Tailwind classes: `text-[48px] leading-[1.2] tracking-tight`.",
            "recommendation": "Synchronize heading tokens in tailwind.config.js."
        },
        {
            "feature": "Primary CTA Button",
            "spec": "Color: Indigo-500 (#6366F1), Radius: 16px",
            "actual": "Color: Indigo-600 (#4F46E5), Radius: 8px",
            "deviation": "Color mismatch (1 shade off) and Radius is 50% too sharp.",
            "severity": "critical",
            "fix": "Update button classes to `bg-indigo-500 rounded-2xl`.",
            "recommendation": "Verify global button component border-radius constant."
        },
        {
            "feature": "Navigation Grid Spacing",
            "spec": "80px Horizontal Gutters between items",
            "actual": "72px Horizontal Gutters",
            "severity": "critical",
            "deviation": "Spacing inconsistent by 8px. Breaks the 8px grid alignment.",
            "fix": "Update flex container gap: `gap-20` (80px) instead of `gap-[72px]`.",
            "recommendation": "Use 8-point grid utility classes instead of arbitrary values."
        },
        {
            "feature": "Spell Check: Landing Page",
            "spec": "Source copy: 'Streamline your workflow'",
            "actual": "Implementation: 'Stremline your workflow'",
            "deviation": "Typographical error in 'Streamline'.",
            "severity": "bug",
            "fix": "Correct text content in `Hero.tsx` line 12.",
            "recommendation": "Enable VS Code spelling extensions for codebase."
        }
    ]
}

@app.post("/compare")
async def compare_designs(
    figma_file: UploadFile = File(None),
    fe_file: UploadFile = File(None),
    figma_link: str = Form(None),
    web_link: str = Form(None),
    notes: str = Form(None)
):
    if not os.getenv("GOOGLE_API_KEY"):
        # Return mock analysis if API key is missing
        return {"structured_analysis": MOCK_ANALYSIS, "is_mock": True}

    # Read files
    figma_bytes = await figma_file.read() if figma_file else None
    fe_bytes = await fe_file.read() if fe_file else None
    
    prompt = f"""
    Perform a comprehensive Visual Regression Audit of the provided Figma design vs Implementation.
    
    Context:
    - Figma Link: {figma_link if figma_link else 'N/A'}
    - Live Website URL: {web_link if web_link else 'N/A'}
    - Additional Notes: {notes if notes else 'N/A'}

    INSTRUCTIONS:
    1. Compare the Figma spec (provided as image or link) against the Implementation (provided as image or website URL).
    2. If a Live Website URL is provided, focus on the differences between the design and that active URL.
    2. Check Colors, Typography, Spacing, Layout, Border-radius, and Shadows.
    3. Perform a thorough spelling and content audit on all visible labels.
    4. Detect pixel-level deviations.
    5. Suggest fixes specifically for Tailwind CSS.
    
    OUTPUT FORMAT:
    You MUST respond with a JSON object strictly following this schema:
    {{
      "findings": [
        {{
          "feature": "Name of the UI component or section",
          "spec": "Exact spec from Figma",
          "actual": "Current value in implementation",
          "deviation": "Quantified difference (px, %, or text mismatch)",
          "severity": "critical | warning | info | bug",
          "fix": "Tailwind CSS classes or code-level fix",
          "recommendation": "Design system or architectural advice"
        }}
      ]
    }}
    """
    
    try:
        # Construct images list, filtering out any None values
        images_to_process = []
        if figma_bytes:
            images_to_process.append(Image(content=figma_bytes))
        if fe_bytes:
            images_to_process.append(Image(content=fe_bytes))

        response = agent.run(
            prompt,
            images=images_to_process
        )
        # Attempt to parse JSON from response content
        import json
        import re
        # Extract json block if present
        json_match = re.search(r'\{.*\}', response.content, re.DOTALL)
        if json_match:
            structured = json.loads(json_match.group())
            return {"structured_analysis": structured, "analysis": response.content}
        
        return {"analysis": response.content}
    except Exception as e:
        return {"error": str(e), "structured_analysis": MOCK_ANALYSIS, "is_mock": True}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
