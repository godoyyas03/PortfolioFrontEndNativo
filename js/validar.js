// Validação de campos obrigatórios do formulaario de contato

function ValidarCamposFormulario(){
    if(document.form.nome.value == ""){
        alert("Preencher o campo obrigatorio NOME!");
        document.form.nome.focus();
        return false
    }

    if(document.form.email.value == ""){
        alert("Preencher o campo obrigatorio EMAIL!");
        document.form.email.focus();
        return false
    }
    if(document.form.ass.value == ""){
        alert("Preencher o campo obrigatorio ASSUNTO!");
        document.form.ass.focus();
        return false
    }
    if(document.form.msg.value == ""){
        alert("Preencher o campo obrigatorio MENSAGEM!");
        document.form.msg.focus();
        return false
    }
}


