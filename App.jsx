import React from 'react'
import Task_2 from './Task_2'

function App() {

  const id = 1
  const name = "vishnuvardhan"
  const email = "vishnu@gmail.com"
  const role = "Frontend-Developer"
  const company = "Stackly"

  const id2 = 2
  const name2 = "Harshavardhan"
  const email2 = "harsha@gmail.com"
  const role2 = "Frontend-Developer"
  const company2 = "Stackly"

  const id3 = 3
  const name3 = "vishnuHarsha"
  const email3 = "vishnuharsha@gmail.com"
  const role3 = "Backend-Developer"
  const company3 = "Stackly"

  const id4 = 4
  const name4 = "Venkateswarlu Reddy"
  const email4 = "venkateswarlu@gmail.com"
  const role4 = "Testing"
  const company4 = "Stackly"

  const id5 = 5
  const name5 = "Madhavi"
  const email5 = "madhavi@gmail.com"
  const role5 ="Full Stack Developer"
  const company5 = "Stackly"

  return (
    <div>
      <Task_2 id={id} name={name} email={email} role={role} company={company} />
      <Task_2 id={id2} name={name2} email={email2} role={role2} company={company2} />
      <Task_2 id={id3} name={name3} email={email3} role={role3} company={company3} />
      <Task_2 id={id4} name={name4} email={email4} role={role4} company={company4} />
      <Task_2 id={id5} name={name5} email={email5} role={role5} company={company5} />
    </div>
  )
}

export default App
