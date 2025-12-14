"use strict";

module.exports = (sequelize, DataTypes) => {
	const Paciente = sequelize.define(
		"Paciente",
		{
			cpf: {
				type: DataTypes.STRING,
				primaryKey: true,
			},
			nome: DataTypes.STRING,
			email_usuario: DataTypes.STRING,
            data_nascimento: DataTypes.DATE,
            foto_url: DataTypes.STRING,
		},
		{
			sequelize,
			tableName: "paciente",
			schema: "public",
			freezeTableName: true,
			timestamps: false,
		},
	);

	Paciente.associate = function (models) {
		Paciente.hasMany(models.Consulta, {
			foreignKey: "cpf_paciente",
			sourceKey: "cpf",
		});
        Paciente.hasMany(models.Exame, {
            foreignKey: "cpf_paciente",
            sourceKey: "cpf",
        });
        Paciente.belongsTo(models.Usuario, {
            foreignKey: "email_usuario",
            targetKey: "email",
        });
	};

	return Paciente;
};
