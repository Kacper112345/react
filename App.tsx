import { useState } from "react"


function PanelAdmina() {
  return (
    <>
    <h1>ADMIN</h1>

    <h3>Strona załadowana poprawnie</h3>
    </>
  )
}


function Login() {


  return (
  <>
  <label>Logowanie</label>
  <input type="text" placeholder="Login" />
  <br />
  <label>Hasło</label>
  <input type="password"/>
 </>
  )
}


function App() {
 const lista = [
  {title: 'masło', id: 1},
  {title: 'chleb', id: 2},
  {title: 'baton', id: 3}
]

const [imie,setimie] = useState('Kacper')
const [nazwisko,setnazwisko] = useState('benc')

const [przycisk,setprzycisk] = useState(0)

const isLogged = false

let content;
if(isLogged) {
  content = <PanelAdmina/>
}

else {
  content = <Login/>
}

const listItems = lista.map(produkt => (
 <li key={produkt.id}>{produkt.title}</li>

))

function imienazwisko() {
  setimie('Mirek')
  setnazwisko('Z')
}


function inkr() {
  setprzycisk(przycisk + 1)
}


function Benc() {
  return(
    <>
    
    <h1>Siema</h1>
    </>
  )
}


return (
  <>{content}
  <h2>{listItems}</h2>
<button onClick={imienazwisko}>Zaaktualizuj dane</button>
   <button onClick={inkr}>{przycisk}</button>
   <p>{imie}</p>
   <Benc />
  </>

)
  
}

export default App