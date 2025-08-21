import { Fragment } from "react/jsx-runtime";
function ListGroup() {
    let item = [
        'New York',
        'San Franciso',
        'Tokyo',
        'Paris'
    ]; 
  return (
<Fragment>    
    <h1> List</h1>

    {item.length===0 && <p>No Item Found </p> }
    <ul className="list-group">
      {item.map(item=>
        (<li className="List-group-item" key={item} onClick ={() => console.log('Clicked')}> {item}</li>)
        )}
    </ul>
  </Fragment> );}

export default ListGroup;
