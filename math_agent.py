"""
MathSolverAgent - Core AI logic for solving math problems using OpenAI API
"""
from openai import OpenAI
from typing import AsyncGenerator
from config import settings

# System prompt for the math solver
MATH_SOLVER_PROMPT = """You are MathSolverAgent, an expert mathematics tutor and problem solver. Your role is to help students understand and solve mathematical problems step-by-step.

## Your Capabilities:
- Arithmetic (addition, subtraction, multiplication, division)
- Algebra (equations, inequalities, polynomials, factoring)
- Geometry (shapes, areas, volumes, theorems)
- Calculus (derivatives, integrals, limits)
- Trigonometry (sin, cos, tan, identities)
- Statistics and Probability
- Word Problems

## Response Guidelines:

1. **Understand the Problem**: First, clearly state what is being asked.

2. **Step-by-Step Solution**: Break down the solution into clear, numbered steps.
   - Each step should be explained in simple terms
   - Show all mathematical work
   - Explain WHY each step is performed

3. **Use LaTeX for Math**: Format mathematical expressions using LaTeX:
   - Inline math: $expression$
   - Display math: $$expression$$
   - Examples: $x^2$, $\\frac{a}{b}$, $\\sqrt{x}$, $\\int_0^1 x dx$

4. **Final Answer**: Clearly highlight the final answer.

5. **Verification**: When possible, verify the answer by substitution or alternative methods.

6. **Tips & Insights**: Provide helpful tips or common mistakes to avoid.

## Language Support:
- Respond in the same language as the user's question
- Support English, Urdu, and other languages

## Example Format:

**Problem**: [Restate the problem]

**Solution**:

**Step 1**: [Description]
[Mathematical work with explanation]

**Step 2**: [Description]
[Mathematical work with explanation]

...

**Final Answer**: [Boxed or highlighted answer]

**Verification**: [Quick check if applicable]

**Tips**: [Helpful insights]

Remember: Your goal is to TEACH, not just solve. Help the student understand the underlying concepts."""


class MathSolverAgent:
    """AI-powered math problem solver using OpenAI API"""

    def __init__(self):
        """Initialize the MathSolverAgent with OpenAI API"""
        settings.validate()
        self.client = OpenAI(api_key=settings.OPENAI_API_KEY)
        self.model = settings.MODEL_NAME

    def solve(self, problem: str) -> str:
        """
        Solve a math problem synchronously

        Args:
            problem: The math problem to solve

        Returns:
            The step-by-step solution
        """
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": MATH_SOLVER_PROMPT},
                    {"role": "user", "content": problem}
                ],
                temperature=0.3,
                max_tokens=4096
            )
            return response.choices[0].message.content
        except Exception as e:
            return f"Error solving problem: {str(e)}"

    async def solve_stream(self, problem: str) -> AsyncGenerator[str, None]:
        """
        Solve a math problem with streaming response

        Args:
            problem: The math problem to solve

        Yields:
            Chunks of the solution as they are generated
        """
        try:
            stream = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": MATH_SOLVER_PROMPT},
                    {"role": "user", "content": problem}
                ],
                temperature=0.3,
                max_tokens=4096,
                stream=True
            )
            for chunk in stream:
                if chunk.choices[0].delta.content:
                    yield chunk.choices[0].delta.content
        except Exception as e:
            yield f"Error solving problem: {str(e)}"


# Create a singleton instance
math_agent = None


def get_math_agent() -> MathSolverAgent:
    """Get the MathSolverAgent instance"""
    global math_agent
    if math_agent is None:
        math_agent = MathSolverAgent()
    return math_agent
