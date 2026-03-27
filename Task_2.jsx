import React from 'react'

function Task_2({id,name,email,role,company}) {
  return (
    <div>
    <table style={{ margin: "40px auto" }} border="1">
  <thead>
    <tr>
      <th>S.no</th>
      <th>Name</th>
      <th>Email</th>
      <th>Role</th>
      <th>Company</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>{id}</td>
      <td>{name}</td>
      <td>{email}</td>
      <td>{role}</td>
      <td>{company}</td>
    </tr>
  </tbody>
</table>
    </div>
  )
}

export default Task_2
