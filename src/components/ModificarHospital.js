import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios'
import { Navigate } from 'react-router-dom'

export default class ModificarHospitales extends Component {
    cajaid = React.createRef()
    cajanombre = React.createRef()
    cajadireccion = React.createRef()
    cajatelefono = React.createRef()
    cajacamas = React.createRef()

    urlHospitales = Global.urlHospitales;

    state = {
        status: false,
        hospital: []
    }

    loadHospital = () => {
        let request = `/${this.props.idHospital}`
        axios.get(this.urlHospitales+request).then(response => {
            this.setState({
                hospital: response.data
            })
        })
    }

    updateHospital = (event) => {
        event.preventDefault()
        let camas = parseInt(this.cajacamas.current.value)
        let hospital = {
            idHospital: this.props.idHospital,
            nombre: this.cajanombre.current.value,
            direccion: this.cajadireccion.current.value,
            telefono: this.cajatelefono.current.value,
            camas: camas
        }
        axios.put(this.urlHospitales, hospital).then(response => {
            alert("Se ha modificado correctamente.")
            this.setState({
                status: true
            })
        })
    }

    componentDidMount = () => {
        this.loadHospital()
    }
  render() {
    if (this.state.status === true) {
      return <Navigate to="/" />
    }
    return (
        
      <div className='container'>
        <h1>Nuevo hospital</h1>
        <label>ID: </label>
        <input type="number" disabled defaultValue={this.state.hospital.idHospital} ref={this.cajaid}/>
        <label>Nombre: </label>
        <input type="text" ref={this.cajanombre} defaultValue={this.state.hospital.nombre}/>
        <label>Direccion: </label>
        <input type="text" ref={this.cajadireccion} defaultValue={this.state.hospital.direccion}/>
        <label>Telefono: </label>
        <input type="text" ref={this.cajatelefono} defaultValue={this.state.hospital.telefono}/>
        <label>Camas: </label>
        <input type="number" ref={this.cajacamas} defaultValue={this.state.hospital.camas}/>
        <button onClick={this.updateHospital} className='btn btn-primary'>Modificar</button>
      </div>
    )
  }
}
