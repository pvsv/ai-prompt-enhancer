from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
import os
import re

# =========================
# LOAD ENV
# =========================

load_dotenv()

# =========================
# OPENROUTER CLIENT
# =========================

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
)

# =========================
# FASTAPI
# =========================

app = FastAPI()

# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# REQUEST MODEL
# =========================

class PromptRequest(BaseModel):
    role: str
    prompt: str
    score: int

# =========================
# ROOT API
# =========================

@app.get("/")
def home():
    return {
        "message": "AI Prompt Enhancer Backend Running"
    }

# =========================
# ENHANCE API
# =========================

@app.post("/enhance")
def enhance_prompt(data: PromptRequest):

    role = data.role
    user_prompt = data.prompt
    score = data.score

    # =========================
    # AI INSTRUCTION
    # =========================

    instruction = f"""
You are an advanced AI Prompt Enhancer System.

Your task is to iteratively improve prompts.

IMPORTANT RULES:
- The given prompt may already be AI-enhanced.
- Analyze the current prompt quality score.
- Improve the prompt further.
- Add more clarity, structure, depth, constraints, examples, and professionalism.
- Avoid repeating previous content.
- Preserve original intent.
- Increase prompt engineering quality progressively.

ROLE:
{role}

CURRENT PROMPT SCORE:
{score}

CURRENT PROMPT:
{user_prompt}

Your goal:
- If score is low → improve significantly
- If score is already high → refine with advanced optimization
- Each iteration must produce a BETTER version than previous

Return ONLY in this format:

SCORE: 95

PROMPT:
enhanced prompt here
"""
    try:

        # =========================
        # OPENROUTER API CALL
        # =========================

        response = client.chat.completions.create(
            model="openai/gpt-3.5-turbo",
            messages=[
                {
                    "role": "user",
                    "content": instruction
                }
            ]
        )

        text = response.choices[0].message.content

        print("AI RESPONSE:")
        print(text)

        # =========================
        # PARSE SCORE
        # =========================

        score_match = re.search(r"SCORE:\s*(\d+)", text)

        if score_match:
            new_score = int(score_match.group(1))
        else:
            new_score = min(score + 10, 98)

        # =========================
        # PARSE PROMPT
        # =========================

        if "PROMPT:" in text:
            enhanced_prompt = text.split("PROMPT:")[1].strip()
        else:
            enhanced_prompt = text

        # =========================
        # RESPONSE
        # =========================

        return {
            "enhanced_prompt": enhanced_prompt,
            "score": new_score
        }

    except Exception as e:

        print("ERROR:", str(e))

        return {
            "error": str(e)
        }