import React, { Component } from 'react'
import styles from "../styles/components/result.module.scss"

export class Result extends Component {
  render() {
    return (
      <div className={styles.container}>
        <h2>{this.props.name}</h2>
        <p>
          Result: {this.props.result} / {this.props.count}
        </p>
        <div>
            (this.props.info.questions.nap((question, i) => {
               <div key={ i }>
                {TestQuestion.questionText}
                <ul>
                    <li
                    key={ j }
                    className={this.props.result[i] === &&
                      question.carrectAnswer === answer
                      ? styles.correct
                      : this.props.result[i] === answer &&
                      question.correctAnswer !=== answer
                      ? styles.wrong
                    : **
                    }
                    >
                        {answer}
                    </li>
                    })
                    )
                </ul>
               </div>
  
        </div>
        <button className={styles.btn} onClick={this.props.tryAgain}>Try again</button>
      </div>
    )
  }
}

export default Result