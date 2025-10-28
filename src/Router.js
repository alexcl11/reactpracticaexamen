import React, { Component } from 'react'
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import Menu from './components/Menu'
import Home from './components/Home'
import Hospital from './components/Hospital';
import CreateHospitales from './components/CreateHospitales';
import ModificarHospitales from './components/ModificarHospital';

export default class Router extends Component {
  render() {
    function HospitalElement() {
        let {id} = useParams();
        return <Hospital idHospital={id} />
    }
    function UpdateHospitalElement() {
        let {id} = useParams();
        return <ModificarHospitales idHospital={id} />
    }
    return (
      <BrowserRouter>
      <Menu/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/hospital/:id' element={<HospitalElement/>}/>
            <Route path='/createhospitales' element={<CreateHospitales/>}/>
            <Route path='/updatehospital/:id' element={<UpdateHospitalElement/>}/>
        </Routes>
      </BrowserRouter>
    )
  }
}
