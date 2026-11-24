import Header from "../components/Header";

function About({cart}){
    return (
        <div>
            <Header cartCount={cart.length}/>
            <h1>about</h1>
        </div>
    )
}

export default About