import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios'
import { Navigate } from 'react-router-dom'

export default class CreateHospitales extends Component {
    cajaid = React.createRef()
    cajanombre = React.createRef()
    cajadireccion = React.createRef()
    cajatelefono = React.createRef()
    cajacamas = React.createRef()

    urlHospitales = Global.urlHospitales;

    state = {
        status: false
    }

    createHospital = (event) => {
        event.preventDefault()
        let id = parseInt(this.cajaid.current.value)
        let camas = parseInt(this.cajacamas.current.value)
        let hospital = {
            idHospital: id,
            nombre: this.cajanombre.current.value,
            direccion: this.cajadireccion.current.value,
            telefono: this.cajatelefono.current.value,
            camas: camas
        }
        axios.post(this.urlHospitales, hospital).then(response => {
            alert("Se ha creado correctamente.")
            this.setState({
                status: true
            })
        })
    }

  render() {
    if (this.state.status === true) {
      return <Navigate to="/" />
    }
    return (
        
      <div className='container'>
        <h1>Nuevo hospital</h1>
        <label>ID: </label>
        <input type="number" ref={this.cajaid}/>
        <label>Nombre: </label>
        <input type="text" ref={this.cajanombre}/>
        <label>Direccion: </label>
        <input type="text" ref={this.cajadireccion}/>
        <label>Telefono: </label>
        <input type="text" ref={this.cajatelefono}/>
        <label>Camas: </label>
        <input type="number" ref={this.cajacamas}/>
        <button onClick={this.createHospital} className='btn btn-primary'>Crear</button>
      </div>
    )
  }
}
