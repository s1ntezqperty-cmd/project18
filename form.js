import React from "react";

class Form extends React.Component {
    render() {
        return (
          <div>
            <label htmlFor="Name">Name</label>
            <input 
            type="text"
            name="name"
            />
            <label htmlFor="Name">Surname</label>
            <input 
            type="text"
            name="surname"
            />
            <label htmlFor="Name">Phone</label>
            <input 
            type="text"
            name="phone"
            />
            <button>Add to team</button>
          </div>
        );
    }
}
export default Form;