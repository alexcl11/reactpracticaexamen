import React, { Component } from 'react'
import Global from '../Global';
import axios from 'axios';
import { NavLink } from 'react-router-dom';

export default class Home extends Component {
    urlHospitales = Global.urlHospitales;
    
        state = {
            hospitales : []
        }
    
        loadHospitales = () => {
            axios.get(this.urlHospitales).then((response) => {
                this.setState({
                    hospitales: response.data,
                });
                });
        }
        
        deleteHospital = (idHospital) => {
            axios.delete(this.urlHospitales+`/${idHospital}`).then(response => {
                alert("Se ha eliminado el hospital correctamente")
                this.loadHospitales()
            })
        }

        componentDidMount = () => {
            this.loadHospitales()
        }

        

  render() {
    return (
      <div>
        <table>
            <thead>
                <tr>
                    <th>ID Hospital</th>
                    <th>Nombre</th>
                    <th>Direccion</th>
                    <th>Telefono</th>
                    <th>Camas</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {
                    this.state.hospitales.map((hospital, index) => {
                        return (
                            <tr key={index}>
                                <td>{hospital.idHospital}</td>
                                <td>{hospital.nombre}</td>
                                <td>{hospital.direccion}</td>
                                <td>{hospital.telefono}</td>
                                <td>{hospital.camas}</td>
                                <td><NavLink to={`/updatehospital/${hospital.idHospital}`} className="btn btn-primary">
                                    Modificar
                                    </NavLink>
                                    <button onClick={() => {this.deleteHospital(hospital.idHospital)}} className='btn btn-danger'>Borrar</button>
                                </td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
      </div>
    )
  }
}
