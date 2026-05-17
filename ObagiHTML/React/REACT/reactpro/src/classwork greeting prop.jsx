function Greeting(john){
    return <h1>Hello, john</h1>
}

function Button(on click){
    return
    <Button onClick={b2}>{text}</Button>
}

function image(src,alt){
    return <img src={src}alt={alt}/>;
}


function list(item){
    return(
        <ul>
            {items.map(items,index)=>(<li key={index}>{item}</li>)}
        </ul>
    ):
}


function card(meat ings){
    return(
        <div>
            <hz>meat ings</hz>
            <p>red meat</p>
        </div>
    ):
}


export{c  ard, Button, image, list, Greeting}