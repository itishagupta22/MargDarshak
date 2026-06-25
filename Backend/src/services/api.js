const API_URL = "http://127.0.0.1:8000";

export async function submitCareerAssessment(answers) {

    const response = await fetch(
        `${API_URL}/career-assessment`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                answers
            })
        }
    );

    return await response.json();
}
