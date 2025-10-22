export default function GreetingCard({name,message,color}){








    return(
        <div>
            <h2 style={{backgroundColor:color}}>Hello {name}!, {message}</h2>
        </div>
    )
}