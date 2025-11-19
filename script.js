function verificarSenha() {
            const senha = document.getElementById('senha').value;
            const senhaCorreta = "19072025";

            if (senha === senhaCorreta) {
                document.getElementById('senhaTela').style.display = 'none';
                document.getElementById('conteudo').style.display = 'block';
            } else {
                document.getElementById('erro').innerText = "Senha incorreta. Tente novamente.";
            }
        }

        function openAba(evt, nomeAba) {
            var i, abas, tablinks;
            abas = document.getElementsByClassName("aba");
            for (i = 0; i < abas.length; i++) {
                abas[i].style.display = "none";
            }
            tablinks = document.getElementsByClassName("tablink");
            for (i = 0; i < tablinks.length; i++) {
                tablinks[i].className = tablinks[i].className.replace(" active", "");
            }
            document.getElementById(nomeAba).style.display = "block";
            evt.currentTarget.className += " active";
        }