module.exports = (sequelize, Sequelize) => {
    const Partido = sequelize.define("partidos", {
        id_partido: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        equipo_visitante: {
            type: Sequelize.STRING,
            allowNull: false
        },
        equipo_local: {
            type: Sequelize.STRING,
            allowNull: false
        },
        fecha_partido: {
            type: Sequelize.DATE,
            allowNull: false
        },
          hora_inicio: {
            type: Sequelize.STRING,
            allowNull: false
        },
          tipo_partido: {
            type: Sequelize.STRING,
            allowNull: false
        },
        estadio: {
            type: Sequelize.STRING,
            allowNull: false
        },
        estado: {
            type: Sequelize.STRING,
            allowNull: false
        },
        categoria: {
            type: Sequelize.STRING,
            allowNull: false,
        },
    });

    return Partido;
};
