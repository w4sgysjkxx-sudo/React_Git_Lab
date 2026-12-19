
import { useState } from 'react'
import './App.css'

import { addition } from './calculator/addition'
import { subtraction } from './calculator/subtraction'
import { division } from './calculator/division'
import { power } from './calculator/power'

function App() {
  const [number1, setNumber1] = useState('')
  const [number2, setNumber2] = useState('')
  const [result, setResult] = useState('Здесь появится результат')
  const [error, setError] = useState('')

  function calculate(operation) {
    if (number1 === '' || number2 === '') {
      setError('Введите оба числа!')
      setResult('Здесь появится результат')
      return
    }

    let a = Number(number1)
    let b = Number(number2)

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      setError('Введите корректные числа!')
      return
    }

    setError('')

    let answer

    if (operation === 'addition') {
      answer = addition(a, b)
    }

    if (operation === 'subtraction') {
      answer = subtraction(a, b)
    }

    if (operation === 'division') {
      if (b === 0) {
        setError('На ноль делить нельзя!')
        setResult('Ошибка')
        return
      }

      answer = division(a, b)
    }

    if (operation === 'power') {
      answer = power(a, b)
    }

    setResult(String(answer))
  }

  function clearCalculator() {
    setNumber1('')
    setNumber2('')
    setResult('Здесь появится результат')
    setError('')
  }

  return (
    <div className="container">
      <h1>Калькулятор</h1>
      <p className="subtitle">Простые математические операции</p>

      <div className="inputs">
        <div className="input-group">
          <label>Первое число</label>
          <input
            type="number"
            value={number1}
            onChange={(e) => setNumber1(e.target.value)}
            placeholder="Введите число"
          />
        </div>

        <div className="input-group">
          <label>Второе число</label>
          <input
            type="number"
            value={number2}
            onChange={(e) => setNumber2(e.target.value)}
            placeholder="Введите число"
          />
        </div>
      </div>

      <h2>Выберите операцию</h2>

      <div className="buttons">
        <button onClick={() => calculate('addition')}>
          Сложение
        </button>

        <button onClick={() => calculate('subtraction')}>
          Вычитание
        </button>

        <button onClick={() => calculate('division')}>
          Деление
        </button>

        <button onClick={() => calculate('power')}>
          Степень
        </button>
      </div>

      <div className="result-box">
        <p>Результат:</p>
        <h2>{result}</h2>
      </div>

      {error !== '' && (
        <p className="error">{error}</p>
      )}

      <button className="clear-button" onClick={clearCalculator}>
        Очистить
      </button>
    </div>
  )
}

export default App
