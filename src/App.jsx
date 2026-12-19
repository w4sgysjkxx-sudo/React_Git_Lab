
import './App.css'

function App() {
  console.log("МЕНЮ КАЛЬКУЛЯТОРА")
  console.log("1. Ввести два числа")
  console.log("2. Выполнить сложение")
  console.log("3. Выполнить вычитание")
  console.log("4. Выполнить деление")
  console.log("5. Возвести число в степень")
  console.log("0. Выход")

  return (
    <div className="container">
      <h1>Калькулятор</h1>

      <h2>Меню программы</h2>

      <div className="menu">
        <p>1. Ввести два числа</p>
        <p>2. Выполнить сложение</p>
        <p>3. Выполнить вычитание</p>
        <p>4. Выполнить деление</p>
        <p>5. Возвести число в степень</p>
        <p>0. Выход</p>
      </div>
    </div>
  )
}

export default App
