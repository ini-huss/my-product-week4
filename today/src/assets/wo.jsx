import 'react'
function wo(){
    const tasks=[
        {id:1,nam:"Cpp",done:true},
        {id:2,nam:"Java",done:false},
        {id:3,nam:"Python",done:true},
     ];
     return(
        <>
        {tasks.map((task)=>(
            <li key={task.id}>
{task.nam}<br/>{task.completed?'Keep it up!':'Work hard'}
            </li>
        ))}
        </>
     )
}
export default wo;