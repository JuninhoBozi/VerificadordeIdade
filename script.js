var anoNascimento = window.document.getElementById('anoNascimento')
        var verificar = window.document.getElementById('verificar')
        var sexo = window.document.getElementsByName('sexo')
        var res = window.document.getElementById('res')
        

        var ano = new Date()
        var anoAtual = ano.getFullYear()

        verificar.addEventListener('click', idade)

        function idade() {
            var idadeAtual = anoAtual - anoNascimento.value
            var image = window.document.createElement('img')

            if (anoNascimento.value.length == 0 || anoNascimento.value > anoAtual) {
                res.innerHTML = 'Ano inválido!'
            } else {
                var genero = ''
                if (sexo[0].checked) {
                    genero = 'Homem'
                    if (idadeAtual < 12) {
                        image.setAttribute('src', 'image/criancaM.webp')
                    } else if (idadeAtual < 17) {
                        image.setAttribute('src', 'image/adolescenteM.webp')
                    } else if (idadeAtual < 28) {
                        image.setAttribute('src', 'image/jovemM.webp')
                    } else if (idadeAtual < 59) {
                        image.setAttribute('src', 'image/adultoM.webp')
                    } else {
                        image.setAttribute('src', 'image/idosoM.webp')
                    }
                } else {
                    genero = 'Mulher'
                    if (idadeAtual < 5) {
                        image.setAttribute('src', 'image/criancaF.webp')
                    } else if (idadeAtual < 12) {
                        image.setAttribute('src', 'image/adolescenteF.webp')
                    } else if (idadeAtual < 17) {
                        image.setAttribute('src', 'image/jovemF.webp')
                    } else if (idadeAtual < 59) {
                        image.setAttribute('src', 'image/adultoF.webp')
                    } else {
                        image.setAttribute('src', 'image/idosoF.webp')
                    }
                }
                res.innerHTML = `genero: ${genero} | Idade: ${idadeAtual}`
                res.appendChild(image)
            }
        }