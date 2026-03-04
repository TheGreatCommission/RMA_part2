// --- DATA FOR QUESTIONS ABOVE BOX 2 ---
const part1Data = [
    {
        category: "Part II: Algebra and Proportions",
        questions: [
            {
                number: 29,
                text: "If $r$ is an integer, select all possible values that can be represented by $2r - 1$.",
                type: "checkbox",
                options: ["$-5$", "$-27$", "$-82$", "$99$", "$46$", "$122$"],
                answer: ["0", "1", "3"] // 2r - 1 represents odd numbers. Indexes 0, 1, 3 are odd.
            },
            {
                number: 30,
                text: "At a fruit stand, apples are priced at 3 for Php100. Which of the following expressions can be used to find the amount to be paid (cost) for any number of apples? Select the correct answers.",
                type: "checkbox",
                options: [
                    "a. $\\text{cost} = \\frac{100}{3}$",
                    "b. $\\text{cost} = \\frac{3n}{100}$",
                    "c. $\\text{cost} = 100n$",
                    "d. $\\text{cost} = \\frac{100n}{3}$",
                    "e. $3:100 = n:\\text{cost}$"
                ],
                answer: ["3", "4"] // d and e are mathematically correct
            }
        ]
    }
];

// --- DATA FOR QUESTIONS BELOW BOX 2 ---
const part2Data = [
    {
        category: "Questions based on Box 2",
        questions: [
            {
                number: 31,
                text: "Write two possible values for $a$ and $b$ that will make the equation in Box 2 true.",
                type: "short-answer-multi",
                inputs: [
                    { label: "$a =$", name: "q31_a" },
                    { label: "$b =$", name: "q31_b" }
                ]
                // Handled via custom math logic in the grading function (b - a must equal 14)
            },
            {
                number: 32,
                text: "Which statement is always true about $a$ and $b$? [Refer to Box 2]",
                type: "radio",
                options: [
                    "a. $a$ is greater than $b$.",
                    "b. The sum of $a$ and $b$, $(a + b)$, is 20.",
                    "c. The difference between $b$ and $a$, $(b - a)$, is 14.",
                    "d. $a$ and $b$ can take any value."
                ],
                answer: "2" // c is correct
            },
            {
                number: 33,
                text: "Shown below is the solution to the given linear equation.<br><br><div style='text-align: center; line-height: 1.8; background: #fafafa; padding: 10px; border: 1px solid #ddd; border-radius: 5px; width: fit-content; margin: 0 auto;'>$5y - 8 = 14 - 3y$ &mdash; ①<br>$5y + 3y - 8 = 14$ &mdash; ②<br>$8y - 8 = 14$<br>$8y = 14 + 8$<br>$8y = 22$<br>$y = \\frac{11}{4} \\text{ or } 2.75$</div><br>What reason can we use to transform equation ① into equation ②?",
                type: "radio",
                options: [
                    "a. If we subtract $3y$ from both sides of equation ①, the equation will remain true.",
                    "b. If we subtract $8$ from both sides of equation ①, the equation will remain true.",
                    "c. If we add $3y$ to both sides of equation ①, the equation will remain true.",
                    "d. If we divide both sides of equation ① by $8$, the equation will remain true."
                ],
                answer: "2" // c is correct
            },
            {
                number: 34,
                text: "How much does it cost to rent the tricycle for 5 days? [Refer to Figure 5]",
                type: "short-answer",
                keywords: ["1450"] // Example answer, update based on your actual figure!
            },
            {
                number: 35,
                text: "What does the number 250 in the formula represent? [Refer to Figure 5]",
                type: "radio",
                options: [
                    "a. The daily cost of renting the tricycle.",
                    "b. The number of days the tricycle is rented.",
                    "c. The fixed cost of renting the tricycle.",
                    "d. The total cost of renting for one day."
                ],
                answer: "0" // a is correct
            },
            {
                number: 36,
                text: "In Figure 5, what does the number 200 in the formula represent?",
                type: "short-answer",
                keywords: ["fixed", "initial", "base", "deposit", "down payment", "flat rate"]
            },
            {
                number: 37,
                text: "What aspect of the graph in Figure 5 represents the 200 in the formula?",
                type: "radio",
                options: [
                    "a. x-intercept",
                    "b. y-intercept",
                    "c. slope",
                    "d. minimum point"
                ],
                answer: "1" // b is correct
            },
            {
                number: 38,
                text: "In <em>Figure 6</em>, if the measure of angle P is 30 degrees (that is, $p = 30$), which of the following are possible values for $q$ and $r$? Choose 2 that are correct among the choices. Note that the triangle is not drawn to scale.",
                type: "checkbox",
                options: [
                    "a. $q = 10$ and $r = 140$",
                    "b. $q = 10$ and $r = 130$",
                    "c. $q = 110$ and $r = 30$",
                    "d. $q = 100$ and $r = 80$",
                    "e. $q = 100$ and $r = 50$"
                ],
                answer: ["0", "4"] // sum must be 150
            },
            {
                number: 39,
                text: "In <em>Figure 6</em>, if the measure of angle R is 60 degrees (that is, $r = 60$) and the measure of the exterior angle at Q is 130, what is true about the values of $p$ and $q$? Choose at least one true statement about $p$ and $q$.<br><br>NOTE: <em>The exterior angle of a triangle forms a 180-degree angle with the adjacent interior angle.</em>",
                type: "checkbox",
                options: [
                    "a. The sum of $p$ and $q$ is 130.",
                    "b. $p$ and $q$ can have several values.",
                    "c. The value of $p$ is 70 and the value of $q$ is 50.",
                    "d. The value of $p$ is 50 and the value of $q$ is 70.",
                    "e. The value of $r$ plus $p$ is 130."
                ],
                answer: ["2", "4"]
            },
            {
                number: 40,
                text: "Which of the following statements about the properties of triangles will help determine the values of $p$ and $q$ in the preceding question? Choose those that are applicable. [Refer to Figure 6]",
                type: "checkbox",
                options: [
                    "a. Each angle of an equilateral triangle is 60 degrees.",
                    "b. In an isosceles triangle, the base angles are equal.",
                    "c. The exterior angle and one of the interior angles adjacent to it form a linear pair.",
                    "d. The measure of the exterior angle of a triangle is equal to the sum of the two remote interior angles.",
                    "e. There are six exterior angles in any triangle.",
                    "f. The sum of all the exterior angles of a triangle is 360 degrees."
                ],
                answer: ["2", "3"]
            },
            {
                number: 41,
                text: "What are the lengths of the other two sides of the triangular dog house? [Refer to Figure 7]",
                type: "radio",
                options: [
                    "a. The other two sides are 1.5 meters each.",
                    "b. The other two sides are 2 meters and 3 meters.",
                    "c. The other two sides are 3 meters each.",
                    "d. The other two sides are 4 meters and 6 meters."
                ],
                answer: "0" // Placeholder, adjust based on Figure 7
            },
            {
                number: 42,
                text: "In <em>Figure 7</em>, are the sides of the triangular dog house proportional to the sides of the triangular toy storage? Show your solution or explain your answer.",
                type: "long-answer",
                keywords: ["yes", "proportional", "ratio", "scale", "similar", "divide", "equal"]
            },
            {
                number: 43,
                text: "The base of the toy storage measures 25 centimeters. What are the lengths of its other two sides? [Refer to Figure 7]",
                type: "radio",
                options: [
                    "a. The other two sides are 37.5 centimeters each.",
                    "b. The other two sides measure 50 and 75 centimeters.",
                    "c. The other two sides are 75 centimeters each.",
                    "d. The other two sides measure 100 and 150 centimeters."
                ],
                answer: "0" // Placeholder
            },
            {
                number: 44,
                text: "What is the area of the sidewalk in square meters surrounding the pool? Show your solution. [Refer to Figure 8]<br><em>Use $\\pi = 3.14$.</em>",
                type: "long-answer",
                keywords: ["area", "subtract", "radius", "outer", "inner", "pi"]
            },
            {
                number: 45,
                text: "The park management decides to divide the pool into two equal parts. One part will be designated for adults and has a depth of 1.5 meters, while the other part will be designated for children and has a depth of 0.6 meters. Which of the following will give the total volume of water in the pool? [Refer to Figure 9]",
                type: "radio",
                options: [
                    "a. $10\\pi(2.1)$ cubic meters",
                    "b. $25\\pi(2.1)$ cubic meters",
                    "c. $\\frac{10\\pi(2.1)}{2}$ cubic meters",
                    "d. $\\frac{25\\pi(2.1)}{2}$ cubic meters",
                    "e. $\\frac{100\\pi(2.1)}{2}$ cubic meters"
                ],
                answer: "3" // Placeholder
            },
            {
                number: 46,
                text: "The smaller cylinder inside Figure 10 is removed to create a hole. What is the remaining volume of the larger cylinder? [Refer to Figure 10]",
                type: "radio",
                options: [
                    "a. $200\\pi$ cubic centimeters",
                    "b. $300\\pi$ cubic centimeters",
                    "c. $400\\pi$ cubic centimeters",
                    "d. $500\\pi$ cubic centimeters"
                ],
                answer: "1" // Placeholder
            },
            {
                number: 47,
                text: "How does the volume of the larger cylinder change if its radius is doubled while the height remains the same? Explain your reasoning. [Refer to Figure 10]",
                type: "long-answer",
                keywords: ["four times", "quadruple", "4x", "multiply by 4", "squared"]
            }
        ]
    }
];

// --- FUNCTION TO RENDER QUESTIONS ---
function renderQuestions(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return; 

    let htmlContent = '';

    data.forEach(section => {
        if (section.questions.length > 0) {
            htmlContent += `<div class="category-section">
                <h3 style="color: var(--primary-blue); border-bottom: 2px solid var(--accent-blue); padding-bottom: 5px; margin-top: 30px;">${section.category}</h3>`;
        }

        section.questions.forEach(q => {
            htmlContent += `<div class="question-block" id="question-${q.number}">
                <h4>Question ${q.number}</h4>
                <p>${q.text}</p>`;

            // Render Radio or Checkbox options
            if (q.type === 'checkbox' || q.type === 'radio') {
                htmlContent += `<ul class="options-list">`;
                q.options.forEach((opt, index) => {
                    const id = `q${q.number}_opt${index}`;
                    const inputName = q.type === 'checkbox' ? `q${q.number}[]` : `q${q.number}`;
                    htmlContent += `<li>
                        <input type="${q.type}" id="${id}" name="${inputName}" value="${index}">
                        <label for="${id}">${opt}</label>
                    </li>`;
                });
                htmlContent += `</ul>`;
            } 
            // Render Short Answer Multi inputs
            else if (q.type === 'short-answer-multi') {
                htmlContent += `<div style="margin-top: 15px; padding: 15px; background: #f9f9f9; border-radius: 5px; border: 1px solid #ddd;">`;
                q.inputs.forEach(input => {
                    htmlContent += `<div style="margin-bottom: 10px;">
                        <label style="font-weight: bold; margin-right: 10px;">${input.label}</label>
                        <input type="number" name="${input.name}" style="padding: 8px; width: 100px; border: 1px solid #ccc; border-radius: 4px;">
                    </div>`;
                });
                htmlContent += `</div>`;
            }
            // Render Short Answer
            else if (q.type === 'short-answer') {
                htmlContent += `<div style="margin-top: 15px;">
                    <input type="text" name="q${q.number}" placeholder="Type your answer here..." style="padding: 10px; width: 100%; max-width: 300px; border: 1px solid #ccc; border-radius: 4px;">
                </div>`;
            }
            // Render Long Answer
            else if (q.type === 'long-answer') {
                htmlContent += `<div style="margin-top: 15px;">
                    <textarea name="q${q.number}" rows="4" placeholder="Explain your answer or show your solution here..." style="padding: 10px; width: 100%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; font-family: inherit;"></textarea>
                </div>`;
            }

            // A place to show points after grading (Inline feedback)
            htmlContent += `<div class="feedback" style="display:none; margin-top:10px; font-weight:bold;"></div>`;
            htmlContent += `</div>`; // Close question-block
        });
        
        if (section.questions.length > 0) {
            htmlContent += `</div>`; // Close category-section
        }
    });

    container.innerHTML = htmlContent;
}

// --- TIMER FUNCTION ---
let timerInterval;
function startTimer(durationInMinutes) {
    let timeInSeconds = durationInMinutes * 60;
    const display = document.getElementById('time-left');
    
    timerInterval = setInterval(() => {
        let minutes = Math.floor(timeInSeconds / 60);
        let seconds = timeInSeconds % 60;
        
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;
        
        display.textContent = minutes + ":" + seconds;
        
        if (timeInSeconds < 300) {
            display.style.color = "#c0392b";
        }
        
        if (--timeInSeconds < 0) {
            clearInterval(timerInterval);
            display.textContent = "00:00";
            alert("Time is up! Submitting assessment.");
            document.getElementById('quiz-form').dispatchEvent(new Event('submit'));
        }
    }, 1000);
}

// --- GRADING & SUBMISSION SYSTEM ---
function gradeAssessment(e) {
    e.preventDefault(); // Prevent page refresh
    clearInterval(timerInterval); // Stop timer

    let totalPoints = 0;
    let maxPossiblePoints = 0;
    let summaryData = []; // Store scores for the final table
    
    // Combine all questions into one flat array for easy looping
    const allQuestions = [...part1Data[0].questions, ...part2Data[0].questions];

    allQuestions.forEach(q => {
        let questionPoints = 0;
        maxPossiblePoints += 2; // Max 2 points per question

        const qBlock = document.getElementById(`question-${q.number}`);
        const feedbackDiv = qBlock.querySelector('.feedback');

        // Check Radio answers
        if (q.type === 'radio') {
            const selected = document.querySelector(`input[name="q${q.number}"]:checked`);
            if (selected && selected.value === q.answer) {
                questionPoints = 2;
            }
        }
        
        // Check Checkbox answers
        else if (q.type === 'checkbox') {
            const selectedNodes = document.querySelectorAll(`input[name="q${q.number}[]"]:checked`);
            const selectedValues = Array.from(selectedNodes).map(node => node.value);
            
            let correctCount = 0;
            selectedValues.forEach(val => {
                if (q.answer.includes(val)) {
                    correctCount++;
                } else {
                    correctCount--;
                }
            });
            // Restrict bounds between 0 and 2
            questionPoints = Math.max(0, Math.min(2, correctCount));
        }
        
        // Check Short Answer Multi (Special Logic for Q31)
        else if (q.type === 'short-answer-multi' && q.number === 31) {
            const valA = parseFloat(document.querySelector(`input[name="q31_a"]`).value);
            const valB = parseFloat(document.querySelector(`input[name="q31_b"]`).value);
            
            if (!isNaN(valA) && !isNaN(valB)) {
                if (valB - valA === 14) {
                    questionPoints = 2; 
                }
            }
        }
        
        // Check Text/Long Answers via Keywords
        else if (q.type === 'short-answer' || q.type === 'long-answer') {
            const inputVal = document.querySelector(`[name="q${q.number}"]`).value.toLowerCase();
            let matches = 0;
            
            if (q.keywords && q.keywords.length > 0) {
                q.keywords.forEach(keyword => {
                    if (inputVal.includes(keyword.toLowerCase())) {
                        matches++;
                    }
                });
                if (matches >= 2) questionPoints = 2;
                else if (matches === 1) questionPoints = 1;
            }
        }

        totalPoints += questionPoints;

        // Display inline feedback
        feedbackDiv.style.display = "block";
        feedbackDiv.style.color = questionPoints === 2 ? "green" : (questionPoints === 1 ? "orange" : "red");
        feedbackDiv.innerText = `Points awarded: ${questionPoints} / 2`;

        // Save data for summary & export
        summaryData.push({ number: q.number, points: questionPoints });
    });

    // Generate Summary Table HTML
    let summaryHTML = `
        <div id="assessment-summary" style="margin-top: 40px; padding: 25px; background: #f0f8ff; border: 2px solid #3498db; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h3 style="color: #2c3e50; text-align: center; margin-top: 0; font-size: 1.5rem;">Assessment Complete!</h3>
            <p style="text-align: center; font-size: 1.3rem; font-weight: bold; color: #27ae60;">Total Score: ${totalPoints} / ${maxPossiblePoints}</p>
            <table style="width: 100%; max-width: 500px; margin: 20px auto 0; border-collapse: collapse; background: #fff;">
                <thead>
                    <tr style="background: #2c3e50; color: #fff;">
                        <th style="padding: 12px; border: 1px solid #ddd;">Item Number</th>
                        <th style="padding: 12px; border: 1px solid #ddd;">Score Earned</th>
                    </tr>
                </thead>
                <tbody>
    `;

    summaryData.forEach(item => {
        let color = item.points === 2 ? 'green' : (item.points === 1 ? 'orange' : 'red');
        summaryHTML += `
            <tr>
                <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">Question ${item.number}</td>
                <td style="padding: 10px; border: 1px solid #ddd; text-align: center; font-weight: bold; color: ${color};">${item.points} / 2</td>
            </tr>
        `;
    });

    summaryHTML += `
                </tbody>
            </table>
        </div>
    `;

    // Insert the summary table
    const quizForm = document.getElementById('quiz-form');
    const existingSummary = document.getElementById('assessment-summary');
    if (existingSummary) existingSummary.remove(); 
    quizForm.insertAdjacentHTML('beforeend', summaryHTML);

    // Update submit button state
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.disabled = true;
    submitBtn.style.backgroundColor = "#f39c12"; // Yellow while saving
    submitBtn.innerText = "Saving to Server...";

    // Scroll smoothly to the summary table
    document.getElementById('assessment-summary').scrollIntoView({ behavior: 'smooth' });

    // --- GOOGLE APPS SCRIPT INTEGRATION ---
    const studentName = document.getElementById('student-name').value || "Unknown Student";
    const studentSection = document.getElementById('student-section').value || "Unknown Section";

    const payload = {
        name: studentName,
        section: studentSection,
        totalScore: totalPoints,
        maxScore: maxPossiblePoints,
        itemScores: summaryData 
    };

    // !!! PASTE YOUR WEB APP URL BELOW !!!
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby8yoSIoTQAiBnyMC9_ufH4pCyc4cnxW2-kefVe2nSPzelwkJMHguEtuKMmSamRv4XF/exec";

    fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(payload),
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        }
    })
    .then(response => response.json())
    .then(data => {
        submitBtn.innerText = "Saved & Submitted!";
        submitBtn.style.backgroundColor = "#27ae60"; // Green for success
    })
    .catch(error => {
        console.error("Error saving to Drive:", error);
        submitBtn.innerText = "Submitted (Upload Failed)";
        submitBtn.style.backgroundColor = "#e74c3c"; // Red for error
    });
}

// --- RUN WHEN PAGE LOADS ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Render UI
    renderQuestions(part1Data, 'questions-part1');
    renderQuestions(part2Data, 'questions-part2');

    // 2. Trigger MathJax 
    if (window.MathJax) {
        MathJax.typesetPromise().catch((err) => console.error('MathJax rendering error:', err));
    }

    // 3. Start 40-minute timer
    startTimer(40);

    // 4. Attach Grade event to Form Submit
    const form = document.getElementById('quiz-form');
    if (form) {
        form.addEventListener('submit', gradeAssessment);
    }
});