"use strict";

module.exports = (sequelize, DataTypes) => {
	const Funcionario = sequelize.define(
		"Funcionario",
		{
			cpf: {
				type: DataTypes.STRING,
				primaryKey: true,
			},
			nome: DataTypes.STRING,
			email_usuario: DataTypes.STRING,
            foto_url: DataTypes.STRING,
		},
		{
			sequelize,
			tableName: "funcionario",
			schema: "public",
			freezeTableName: true,
			timestamps: false,
		},
	);

	Funcionario.associate = function (models) {
        Funcionario.belongsTo(models.Usuario, {
            foreignKey: "email_usuario",
            targetKey: "email",
        });
        Funcionario.hasMany(models.Consulta,{
            foreignKey:"cpf_funcionario",
            sourceKey: "cpf"
        });
        Funcionario.hasMany(models.Exame,{
            foreignKey:"cpf_funcionario",
            sourceKey: "cpf"
        });
	};

	return Funcionario;
};
