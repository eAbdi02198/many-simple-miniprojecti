import React, { useState } from 'react'
import './Quiz.css'

export default function Quiz() {
    const questions = [
        {
          id: 1,
          question: "کدام زبان برای طراحی سایت استفاده می‌شود؟",
          options: [
            { text: "Python", isCorrect: false },
            { text: "HTML", isCorrect: true },
            { text: "C++", isCorrect: false },
            { text: "Java", isCorrect: false },
          ],
        },
        {
          id: 2,
          question: "کدام یک فریم‌ورک جاوااسکریپت است؟",
          options: [
            { text: "React", isCorrect: true },
            { text: "Laravel", isCorrect: false },
            { text: "Django", isCorrect: false },
            { text: "Bootstrap", isCorrect: false },
          ],
        },
        {
          id: 3,
          question: "خروجی 2 + '2' در جاوااسکریپت چیست؟",
          options: [
            { text: "4", isCorrect: false },
            { text: "'22'", isCorrect: true },
            { text: "NaN", isCorrect: false },
            { text: "undefined", isCorrect: false },
          ],
        },
      ];

      let [curentquiz,setCurentquiz]=useState(0)
      let [score,setScore]=useState(0)
      let [showscore,setShowscore]=useState(false)

      const cheked=(correct)=>{
        if(correct){
            setScore(score+1)
        }
        const nextquestion = curentquiz + 1
        if(nextquestion >= questions.length){
            setShowscore(true)
        } else {
            setCurentquiz(nextquestion)
        }
      }

  return (
    <div className='quiz-page'>
        {!showscore ? (
            <div className="quiz">
                <div className="quiz-header">
                    <h2>سوالات</h2>
                    <span>سوال {curentquiz+1} از {questions.length}</span>
                </div>
                <div className="quez-matn">
                    <span>{curentquiz+1}-</span>
                    <h1>{questions[curentquiz].question}</h1>
                </div>
                <div className="quiz-options">
                    {questions[curentquiz].options.map((option, index) => (
                        <button key={index} onClick={()=>cheked(option.isCorrect)}>
                            {option.text}
                        </button>
                    ))}
                </div>
            </div>
        ) : (
            <div className="score-section">
                <h2>آزمون تموم شد 🎉</h2>
                <p>امتیاز شما: {score} از {questions.length}</p>
            </div>
        )}
    </div>
  )
}