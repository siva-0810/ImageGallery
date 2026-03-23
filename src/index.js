import React from "react"
import ReactDOM, { createRoot } from "react-dom/client"
import "./style.css"

const root = ReactDOM.createRoot(document.getElementById("root"))

function One(props) {

    return (
        <div className="card">
        <img src={props.url}></img>
        <p>{props.type}</p>
        </div>

    )
}

const arr = [

    {
        url:"https://picsum.photos/id/237/200/300",
        type: "Dog"
    },
    {
        url:"https://picsum.photos/id/40/4106/2806",
        type: "Cat"
    },

    {
        url:"https://picsum.photos/id/63/5000/2813",
        type: "Coffee"
    },

    {
        url:"https://picsum.photos/id/152/3888/2592",
        type: "Flowers"
    },

    {
        url:"https://picsum.photos/id/169/2500/1662",
        type: "Dogs"
    },

    {
        url:"https://picsum.photos/id/175/2896/1944",
        type: "Clock"
    },

    {
        url:"https://picsum.photos/id/179/2048/1365",
        type: "Sea"
    },

    {
        url:"https://picsum.photos/id/200/1920/1280",
        type: "Sheep"
    },

    
]

root.render(
    <div className="body">
    <div className="container">
        {
            arr.map(function(item)
            {
                return (
                    <One url={item.url} type={item.type}></One>
                )
            })
        }
    </div>
    </div>
)