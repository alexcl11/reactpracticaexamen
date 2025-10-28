import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios'
import { NavLink } from 'react-router-dom'

export default class Hospital extends Component {
    
    urlDoctores = Global.urlDoctores
    urlTrabajadores = Global.urlTrabajadores

    state = {
        doctores: [],
        trabajadores: [],
        doctorDetalles: null,
        trabajadorDetalles: null
    }

    loadDoctores = () => {
        let request = `/DoctoresHospital/${this.props.idHospital}`
        axios.get(this.urlDoctores+request).then(response => {
            this.setState({
                doctores: response.data
            })
        })
    }
    loadTrabajadores = () => {
        let request = `/TrabajadoresHospital/${this.props.idHospital}`;
        axios.get(this.urlTrabajadores+request).then(response => {
            this.setState({
                trabajadores: response.data
            })
        })
    }

    loadTrabajadorDetalles = (idTrabajador) => {
        axios.get(this.urlTrabajadores+'/'+idTrabajador).then(response => {
            console.log(response.data)
            this.setState({
                trabajadorDetalles: response.data
            })
        })
        console.log(this.state.trabajadorDetalles)
    }
    loadDoctorDetalles = (idDoctor) => {
        axios.get(this.urlDoctores+'/finddoctor/'+idDoctor).then(response => {
            console.log(response.data)
            this.setState({
                doctorDetalles: response.data
            })
        })
    }

    componentDidMount = () => {
        this.loadDoctores()
        this.loadTrabajadores()
    }

    componentDidUpdate = (oldProps) => {
        if(oldProps.idHospital != this.props.idHospital){
            this.loadDoctores()
            this.loadTrabajadores()
            this.setState({
                trabajadorDetalles: null,
                doctorDetalles: null
            })
        }
    }

  render() {
    return (
      <div className='container d-flex'>
        <div className='container'>
            <h1>Doctores </h1>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID Doctor</th>
                        <th>Apellido</th>
                        <th>Detalles</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        this.state.doctores.map((doctor, index) => {
                            return (<tr key={index}>
                                <td>{doctor.idDoctor}</td>
                                <td>{doctor.apellido}</td>
                                <td><button onClick={()=>{this.loadDoctorDetalles(doctor.idDoctor)}} className="btn btn-primary">Detalles
                                </button></td>                            
                            </tr>)
                        })
                    }
                </tbody>
            </table>
            {
                this.state.doctorDetalles && 
                (<div>
                    <hr></hr>
                    <div className='container'>
                        <h6>Apellido: {this.state.doctorDetalles.apellido}</h6>
                        <h6>Especialidad: {this.state.doctorDetalles.especialidad}</h6>
                        <h6>Salario: {this.state.doctorDetalles.salario} €</h6>
                    </div>
                </div>)
            }
        </div>
        <div className='container'>
            <h1>Trabjadores </h1>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID Trabajador</th>
                        <th>Apellido</th>
                        <th>Detalles</th>
                    </tr>
                </thead>
                <tbody>
                    {

                        this.state.trabajadores.map((trabajador, index) => {
                            return (<tr key={index}>
                                <td>{trabajador.idTrabajador}</td>
                                <td>{trabajador.apellido}</td>
                                <td><button onClick={()=>{this.loadTrabajadorDetalles(trabajador.idTrabajador)}} className='btn btn-primary'>Detalles</button></td>                            
                            </tr>)
                        })

                        
                   }
                </tbody>
            </table>
            {
                this.state.trabajadorDetalles && 
                (<div>
                    <hr></hr>
                    <div className='container'>
                        <h6>Apellido: {this.state.trabajadorDetalles.apellido}</h6>
                        <h6>Oficio: {this.state.trabajadorDetalles.oficio}</h6>
                        <h6>Salario: {this.state.trabajadorDetalles.salario} €</h6>
                    </div>
                </div>)
            }
        </div>
      </div>
    )
  }
}
