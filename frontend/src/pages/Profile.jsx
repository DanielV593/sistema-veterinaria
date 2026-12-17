
import { useEffect, useState } from 'react'
import CardPassword from '../components/profile/CardPassword'
import { CardProfile } from '../components/profile/CardProfile'
import FormProfile from '../components/profile/FormProfile'
import { obtenerPerfil } from '../services/authService'


const Profile = () => {
    const [perfil, setPerfil] = useState(null)

    const fecha = new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric" })

    useEffect(() => {
        let activo = true

        const cargarPerfil = async () => {
            try {
                const datos = await obtenerPerfil()
                if (activo) {
                    setPerfil(datos.usuario)
                    console.log("Datos del perfil:", datos.usuario)
                }
            } catch (error) {
                const mensaje =
                    error.response?.data?.mensaje ||
                    error.message ||
                    "No se pudo cargar el perfil"
                console.error(mensaje)
            }
        }

        cargarPerfil()

        return () => {
            activo = false
        }
    }, [])
    
    return (
        <>

            <div className="relative rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #1F4E5F 0%, #183D4A 60%, #112C36 100%)' }}>
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white" style={{ transform: 'translate(30%, -30%)' }} />
                    <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white" style={{ transform: 'translate(-20%, 20%)' }} />
                </div>
                <div className="relative p-6 flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Información de la cuenta</h1>
                        <p className="mt-0.5 text-md text-[#9EC5D0]">Este módulo te permite gestionar el perfil del usuario</p>
                    </div>
                        <p className="mt-0.5 text-md text-[#9EC5D0]">{fecha}</p>
                </div>
            </div>




                <div className='flex justify-around gap-x-8 flex-wrap gap-y-8 md:flex-nowrap my-4'>

                
                {/* Fomrulario perfil */}
                <div className='w-full md:w-1/2'>
                    {perfil && <FormProfile perfil={perfil} />}
                </div>


                <div className='w-full md:w-1/2'>

                {/* Card para mostrar el perfil y formulario para cambiar la contraseña */}
                    {perfil && <CardProfile perfil={perfil} />}
                    <CardPassword />
                
                </div>
            </div>
        </>

    )
}

export default Profile