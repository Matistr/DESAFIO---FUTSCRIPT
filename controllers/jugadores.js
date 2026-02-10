const { getPlayers, addPlayer } = require('../db/consultas')

const obtenerJugadores = async (req, res) => {
    const { teamID } = req.params
    const jugadores = await getPlayers(teamID)
    
    const jugadoresFormateados = jugadores.map(jugador => ({
        name: jugador.name,
        posicion: jugador.posicion
    }))
    
    res.json(jugadoresFormateados)
}

const registrarJugador = async (req, res) => {
    const { teamID } = req.params
    const jugador = req.body
    await addPlayer({ jugador, teamID })
    res.status(201).json({ message: "Jugador agregado con éxito" })
}


module.exports = { obtenerJugadores, registrarJugador }