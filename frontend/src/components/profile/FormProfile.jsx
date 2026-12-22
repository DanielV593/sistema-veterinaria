
import { useEffect, useState } from 'react'
import { actualizarPerfil } from '../../services/authService'
import useAuthStore from '../store/authStore'

const FormularioPerfil = ({ perfil }) => {
    const [formulario, setFormulario] = useState({
        nombre: '',
        apellido: '',
        direccion: '',
        celular: '',
        correo: ''
    })
    const [mensaje, setMensaje] = useState('')

    useEffect(() => {
        if (!perfil) return

        setFormulario({
            nombre: perfil.nombre || '',
            apellido: perfil.apellido || '',
            direccion: perfil.direccion || '',
            celular: perfil.celular || '',
            correo: perfil.correo || ''
        })
    }, [perfil])

    const manejarCambio = (evento) => {
        const { name, value } = evento.target
        setFormulario((anterior) => ({
            ...anterior,
            [name]: value
        }))
    }

    const manejarEnvio = async (evento) => {
        evento.preventDefault()
        setMensaje('')
        try {
            const datos = await actualizarPerfil(formulario)
            useAuthStore.setState({ usuario: datos.usuario })
            setMensaje('Perfil actualizado correctamente')
        } catch (error) {
            setMensaje(error.response?.data?.mensaje || 'No se pudo actualizar el perfil')
        }
    }


    return (

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className='font-black text-2xl mb-4 text-[#193e4b9b]'>Actualizar perfil</h2>
            <form onSubmit={manejarEnvio}>
                {mensaje && <p className={mensaje.includes('correctamente') ? 'text-green-600' : 'text-red-600'} mb-3 text-sm font-medium>{mensaje}</p>}
                <div>
                    <label className="mb-2 block text-sm font-semibold">Nombre</label>
                    <input type="text" name="nombre" value={formulario.nombre} onChange={manejarCambio} placeholder="Ingresa tu nombre" className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Apellido</label>
                    <input type="text" name="apellido" value={formulario.apellido} onChange={manejarCambio} placeholder="Ingresa tu apellido" className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Dirección</label>
                    <input type="text" name="direccion" value={formulario.direccion} onChange={manejarCambio} placeholder="Ingresa tu dirección" className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Teléfono</label>
                    <input type="tel" name="celular" value={formulario.celular} onChange={manejarCambio} placeholder="Ingresa tu teléfono" className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>
                    <input type="email" name="correo" value={formulario.correo} onChange={manejarCambio} placeholder="Ingresa tu correo" className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>

                <input
                    type="submit"
                    className='bg-gray-800 p-2 mt-5 text-slate-300 font-bold rounded-lg 
                        hover:bg-gray-600 cursor-pointer transition-all'
                    value='Guardar cambios' />

            </form>
        </div>



    )
}

export default FormularioPerfil