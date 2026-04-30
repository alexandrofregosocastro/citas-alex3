import { usePacienteStore } from '../store/store'

const ListadoPacientes = () => {
   
    const pacientes = usePacienteStore(state => state.pacientes)

    return (
        <div className="md:w-1/2 lg:w-3/5 md:h-screen overflow-y-scroll px-5">
            <h2 className="font-black text-3xl text-center">Listado Pacientes</h2>

            {pacientes.length === 0 ? (
                <p className="text-xl mt-5 mb-10 text-center">
                    No hay pacientes aún
                </p>
            ) : (
                pacientes.map(paciente => (
                    <div
                        key={paciente.id}
                        className="mx-5 my-10 bg-white shadow-md px-5 py-10 rounded-xl"
                    >
                        <p className="font-bold mb-3 text-gray-700 uppercase">
                            Nombre: <span className="font-normal normal-case">{paciente.name}</span>
                        </p>
                        <p className="font-bold mb-3 text-gray-700 uppercase">
                            Dueño: <span className="font-normal normal-case">{paciente.caretaker}</span>
                        </p>
                        <p className="font-bold mb-3 text-gray-700 uppercase">
                            Email: <span className="font-normal normal-case">{paciente.email}</span>
                        </p>
                        <p className="font-bold mb-3 text-gray-700 uppercase">
                            Alta: <span className="font-normal normal-case">{paciente.date}</span>
                        </p>
                        <p className="font-bold mb-3 text-gray-700 uppercase">
                            Síntomas: <span className="font-normal normal-case">{paciente.symptoms}</span>
                        </p>
                    </div>
                ))
            )}
        </div>
    )
}

export default ListadoPacientes