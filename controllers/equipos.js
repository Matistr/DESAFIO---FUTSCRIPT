const { getTeams, addTeam } = require('../db/consultas')

const obtenerEquipos = async (req, res) => {
    const equipos = await getTeams()
    
    const equiposFormateados = equipos.map(equipo => ({
        id: equipo.id,
        name: equipo.name
    }))
    
    res.json(equiposFormateados)
}

const agregarEquipo = async (req, res) => {
    const equipo = req.body
    await addTeam(equipo)
    res.send({ message: "Equipo agregado con éxito" })
}

module.exports = { obtenerEquipos, agregarEquipo }