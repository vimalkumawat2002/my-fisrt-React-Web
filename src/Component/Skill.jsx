import React, { useState } from 'react'

const Skill = () => {
  const [skill, setSkill] = useState([])

  const handleSkill = (event) => {
    const value = event.target.id
    const checked = event.target.checked

    if (checked) {
      // skill add karo
      setSkill([...skill, value])
    } else {
      // skill remove karo
      setSkill(skill.filter((item) => item !== value))
    }
  }

  return (
    <div>
      <h1>Vimal</h1>

      <form>
        <label htmlFor="a">PHP</label>
        <input onChange={handleSkill} type="checkbox" id="PHP" />
        <br />
        <hr />

        <label htmlFor="b">JAVA</label>
        <input onChange={handleSkill} type="checkbox" id="JAVA" />
        <br />
        <hr />

        <label htmlFor="c">C++</label>
        <input onChange={handleSkill} type="checkbox" id="C++" />
        <br />
        <hr />

        <label htmlFor="d">C</label>
        <input onChange={handleSkill} type="checkbox" id="C" />
        <br />
        <hr />

        <label htmlFor="e">React</label>
        <input onChange={handleSkill} type="checkbox" id="React" />
        <br />
        <hr />

        <h2>Selected Skills: {skill.join(', ')}</h2>
      </form>
    </div>
     
  )
}

export default Skill
