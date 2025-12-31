import React from 'react'

const Master = () => {
    return (
        <div>
            <h1>Registration Form</h1>
            <form>
                <label>Enter your name:</label><br />
                <input type="text" name="name" /><br />
                <label>Enter your email:</label><br />
                <input type="email" name="email" /><br />
                <label>Enter your password:</label><br />
                <input type="password" name="password" /><br /><br />
                <input id="submit-btn" style={{color:'cyan'}} type="submit" value="Register" />
            </form>

        </div>
    )
}

export default Master
