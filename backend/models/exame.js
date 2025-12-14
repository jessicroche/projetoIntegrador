"use strict";

module.exports = (sequelize, DataTypes) => {
	const Exame = sequelize.define(
		"Exame",
		{
			id: {
				type: DataTypes.INTEGER,
				primaryKey: true,
                autoIncrement:true,
			},
			crm_medico: DataTypes.STRING,
            cpf_paciente: DataTypes.STRING,
            cpf_funcionario: DataTypes.STRING,
            data_solicitacao: DataTypes.DATE,
            tipo_exame: DataTypes.STRING,
		},
		{
			sequelize,
			tableName: "exame",
			schema: "public",
			freezeTableName: true,
			timestamps: false,
		},
	);

	Exame.associate = function (models) {
		Exame.belongsTo(models.Medico, {
			foreignKey: "crm_medico",
			targetKey: "crm",
		});
		Exame.belongsTo(models.Funcionario, {
			foreignKey: "cpf_funcionario",
			targetKey: "cpf",
		});
		Exame.belongsTo(models.Paciente, {
			foreignKey: "cpf_paciente",
			targetKey: "cpf",
		});
    };

	return Exame;
};
