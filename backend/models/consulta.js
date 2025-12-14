"use strict";

module.exports = (sequelize, DataTypes) => {
	const Consulta = sequelize.define(
		"Consulta",
		{
			id: {
				type: DataTypes.INTEGER,
				primaryKey: true,
                autoIncrement:true,
			},
			crm_medico: DataTypes.STRING,
            cpf_paciente: DataTypes.STRING,
            cpf_funcionario: DataTypes.STRING,
            data_hora: DataTypes.DATE,
            estado: DataTypes.STRING,
		},
		{
			sequelize,
			tableName: "consulta",
			schema: "public",
			freezeTableName: true,
			timestamps: false,
		},
	);

	Consulta.associate = function (models) {
		Consulta.belongsTo(models.Medico, {
			foreignKey: "crm_medico",
			targetKey: "crm",
		});
		Consulta.belongsTo(models.Funcionario, {
			foreignKey: "cpf_funcionario",
			targetKey: "cpf",
		});
		Consulta.belongsTo(models.Paciente, {
			foreignKey: "cpf_paciente",
			targetKey: "cpf",
		});
    };

	return Consulta;
};
