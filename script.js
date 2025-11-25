document.addEventListener('DOMContentLoaded', () => {
    const distroButtons = document.querySelectorAll('.btn-distro');
    const langButtons = document.querySelectorAll('.btn-lang');
    const tabContents = document.querySelectorAll('.tab-content');
    const copyButtons = document.querySelectorAll('.copy-btn');

    // Mapeamento de elementos para tradução (10 comandos)
    const elementMap = [
        { key: 'cmd_update', title: document.querySelectorAll('.command-card h3')[0], desc: document.querySelectorAll('.command-card p:not(.distro-info)')[0] },
        { key: 'cmd_user', title: document.querySelectorAll('.command-card h3')[1], desc: document.querySelectorAll('.command-card p:not(.distro-info)')[1] },
        { key: 'cmd_install', title: document.querySelectorAll('.command-card h3')[2], desc: document.querySelectorAll('.command-card p:not(.distro-info)')[2] },
        { key: 'cmd_chmod', title: document.querySelectorAll('.command-card h3')[3], desc: document.querySelectorAll('.command-card p:not(.distro-info)')[3] },
        { key: 'cmd_ls', title: document.querySelectorAll('.command-card h3')[4], desc: document.querySelectorAll('.command-card p:not(.distro-info)')[4] },
        { key: 'cmd_disk', title: document.querySelectorAll('.command-card h3')[5], desc: document.querySelectorAll('.command-card p:not(.distro-info)')[5] },
        { key: 'cmd_ps', title: document.querySelectorAll('.command-card h3')[6], desc: document.querySelectorAll('.command-card p:not(.distro-info)')[6] },
        { key: 'cmd_ip', title: document.querySelectorAll('.command-card h3')[7], desc: document.querySelectorAll('.command-card p:not(.distro-info)')[7] },
        { key: 'cmd_wget', title: document.querySelectorAll('.command-card h3')[8], desc: document.querySelectorAll('.command-card p:not(.distro-info)')[8] },
        { key: 'cmd_tar', title: document.querySelectorAll('.command-card h3')[9], desc: document.querySelectorAll('.command-card p:not(.distro-info)')[9] },
    ];

    // ---------------------------- BANCO DE DADOS DE TRADUÇÃO (Frontend) ----------------------------
    const translations = {
        'pt-br': {
            logo: 'Assistente de Linux', // <--- Alterado aqui
            distro_title: 'Selecione sua Distribuição:',
            copy: 'Copiar',
            copied: 'Copiado!',
            title: 'Assistente de Comandos Linux - PT-BR',
            
            // --- Comandos ---
            cmd_update_title: 'Como atualizar o sistema?',
            cmd_update_desc: 'Este comando irá verificar e instalar todas as atualizações de pacotes disponíveis para o seu sistema.',
            cmd_user_title: 'Como criar um novo usuário?',
            cmd_user_desc: 'Use este comando para adicionar um novo usuário ao sistema com as permissões padrão.',
            cmd_install_title: 'Como instalar um pacote de software?',
            cmd_install_desc: 'Use o gerenciador de pacotes da sua distro para buscar e instalar novos programas.',
            cmd_chmod_title: 'Como dar permissão de execução?',
            cmd_chmod_desc: 'Altera as permissões de um arquivo para torná-lo executável (x).',
            cmd_ls_title: 'Como listar arquivos detalhadamente?',
            cmd_ls_desc: 'Lista todos os arquivos e diretórios na pasta atual (incluindo ocultos) em formato legível.',
            cmd_disk_title: 'Como verificar o uso do disco?',
            cmd_disk_desc: 'Exibe o espaço livre e usado em disco no formato legível para humanos.',
            cmd_ps_title: 'Como ver processos em execução?',
            cmd_ps_desc: 'Lista todos os processos ativos e filtra pelo nome do programa que você está procurando.',
            cmd_ip_title: 'Como descobrir meu endereço IP?',
            cmd_ip_desc: 'Exibe informações detalhadas sobre as interfaces de rede do seu computador (incluindo o endereço IP).',
            cmd_wget_title: 'Como baixar um arquivo da internet?',
            cmd_wget_desc: 'Faz o download de arquivos diretamente de um link HTTP/FTP para o seu diretório atual.',
            cmd_tar_title: 'Como compactar um diretório inteiro?',
            cmd_tar_desc: 'Cria um arquivo compactado `.tar.gz` de um diretório, preservando a estrutura.',
            
            // --- Informações de Distro ---
            info_arch: 'Comando para **Arch Linux / Manjaro / Garuda:**',
            info_ubuntu: 'Comando para **Ubuntu / Xubuntu:**',
            info_suse: 'Comando para **OpenSuse (Zypper):**',
            info_all: 'Comando **comum** a todas as distros:',
        },
        'es': {
            logo: 'Asistente de Linux', // <--- Alterado aqui
            distro_title: 'Seleccione su Distribución:',
            copy: 'Copiar',
            copied: '¡Copiado!',
            title: 'Asistente de Comandos Linux - ES',
            
            // --- Comandos ---
            cmd_update_title: '¿Cómo actualizar el sistema?',
            cmd_update_desc: 'Este comando verificará e instalará todas las actualizaciones de paquetes disponibles para su sistema.',
            cmd_user_title: '¿Cómo crear un nuevo usuario?',
            cmd_user_desc: 'Use este comando para agregar un nuevo usuario al sistema con los permisos predeterminados.',
            cmd_install_title: '¿Cómo instalar un paquete de software?',
            cmd_install_desc: 'Use el gestor de paquetes de su distro para buscar e instalar nuevos programas.',
            cmd_chmod_title: '¿Cómo dar permiso de ejecución?',
            cmd_chmod_desc: 'Cambia los permisos de un archivo para hacerlo ejecutable (x).',
            cmd_ls_title: '¿Cómo listar archivos detalladamente?',
            cmd_ls_desc: 'Enumera todos los archivos y directorios en la carpeta actual (incluidos los ocultos) en formato legible.',
            cmd_disk_title: '¿Cómo verificar el uso del disco?',
            cmd_disk_desc: 'Muestra el espacio libre y usado en el disco en un formato legible para humanos.',
            cmd_ps_title: '¿Cómo ver procesos en ejecución?',
            cmd_ps_desc: 'Enumera todos los procesos activos y filtra por el nombre del programa que está buscando.',
            cmd_ip_title: '¿Cómo averiguar mi dirección IP?',
            cmd_ip_desc: 'Muestra información detallada sobre las interfaces de red de su ordenador (incluida la dirección IP).',
            cmd_wget_title: '¿Cómo descargar un archivo de internet?',
            cmd_wget_desc: 'Descarga archivos directamente desde un enlace HTTP/FTP a su directorio actual.',
            cmd_tar_title: '¿Cómo comprimir un directorio completo?',
            cmd_tar_desc: 'Crea un archivo comprimido `.tar.gz` de un directorio, conservando la estructura.',

            // --- Información de Distro ---
            info_arch: 'Comando para **Arch Linux / Manjaro / Garuda:**',
            info_ubuntu: 'Comando para **Ubuntu / Xubuntu:**',
            info_suse: 'Comando para **OpenSuse (Zypper):**',
            info_all: 'Comando **común** a todas las distros:',
        },
        'en': {
            logo: 'Linux Assistant', // <--- Alterado aqui (equivalente em Inglês)
            distro_title: 'Select your Distribution:',
            copy: 'Copy',
            copied: 'Copied!',
            title: 'Linux Command Assistant - EN',
            
            // --- Comandos ---
            cmd_update_title: 'How to update the system?',
            cmd_update_desc: 'This command will check and install all available package updates for your system.',
            cmd_user_title: 'How to create a new user?',
            cmd_user_desc: 'Use this command to add a new user to the system with default permissions.',
            cmd_install_title: 'How to install a software package?',
            cmd_install_desc: 'Use your distro\'s package manager to search for and install new programs.',
            cmd_chmod_title: 'How to give execution permission?',
            cmd_chmod_desc: 'Changes the permissions of a file to make it executable (x).',
            cmd_ls_title: 'How to list files in detail?',
            cmd_ls_desc: 'Lists all files and directories in the current folder (including hidden ones) in a readable format.',
            cmd_disk_title: 'How to check disk usage?',
            cmd_disk_desc: 'Displays free and used disk space in a human-readable format.',
            cmd_ps_title: 'How to view running processes?',
            cmd_ps_desc: 'Lists all active processes and filters by the program name you are looking for.',
            cmd_ip_title: 'How to find my IP address?',
            cmd_ip_desc: 'Displays detailed information about your computer\'s network interfaces (including the IP address).',
            cmd_wget_title: 'How to download a file from the internet?',
            cmd_wget_desc: 'Downloads files directly from an HTTP/FTP link to your current directory.',
            cmd_tar_title: 'How to compress an entire directory?',
            cmd_tar_desc: 'Creates a compressed `.tar.gz` archive of a directory, preserving the structure.',

            // --- Informações de Distro ---
            info_arch: 'Command for **Arch Linux / Manjaro / Garuda:**',
            info_ubuntu: 'Command for **Ubuntu / Xubuntu:**',
            info_suse: 'Command for **OpenSuse (Zypper):**',
            info_all: 'Command **common** to all distros:',
        }
    };
    
    // ---------------------------- FUNÇÃO PRINCIPAL DE TRADUÇÃO ----------------------------
    function setLanguage(lang) {
        const t = translations[lang];

        // 1. Atualizar Título da Página
        // Mantido o título mais descritivo
        document.title = t.title; 

        // 2. Atualizar Textos Fixos (Incluindo o novo nome do logo)
        document.querySelector('.logo').textContent = t.logo;
        document.querySelector('.distro-selector h2').textContent = t.distro_title;

        // 3. Atualizar Títulos e Descrições de Comandos
        elementMap.forEach(item => {
            if (item.title) item.title.textContent = t[`${item.key}_title`];
            if (item.desc) item.desc.textContent = t[`${item.key}_desc`];
        });

        // 4. Atualizar textos de informação de Distro
        document.querySelectorAll('.distro-info').forEach(info => {
            const key = info.getAttribute('data-key');
            if (t[key]) {
                info.innerHTML = t[key];
            }
        });

        // 5. Atualizar Botões de Copiar (Texto padrão)
        document.querySelectorAll('.copy-btn').forEach(btn => btn.textContent = t.copy);
    }
    
    // ---------------------------- EVENT LISTENERS ----------------------------

    // 1. Troca de Idioma
    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedLang = button.getAttribute('data-lang');
            
            // Atualiza o CSS do botão
            langButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Chama a função de tradução
            setLanguage(selectedLang);
        });
    });

    // 2. Troca de Distro
    distroButtons.forEach(button => {
        button.addEventListener('click', () => {
            distroButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const selectedDistro = button.textContent.toLowerCase().split(' ')[0];
            
            tabContents.forEach(content => {
                const commandCard = content.closest('.command-card');
                
                let distroKey = selectedDistro;
                
                // Agrupando comandos comuns
                if (distroKey === 'manjaro' || distroKey === 'garuda') {
                    distroKey = 'arch'; 
                } else if (distroKey === 'xubuntu') {
                    distroKey = 'ubuntu';
                } else if (distroKey === 'opensuse') {
                    distroKey = 'suse';
                }

                let targetContent = commandCard.querySelector(`[data-distro*="${distroKey}"]`);
                
                // Esconde todas as abas no cartão atual
                commandCard.querySelectorAll('.tab-content').forEach(tab => {
                    tab.classList.remove('active');
                });
                
                // Se encontrar o conteúdo correspondente, mostra-o
                if (targetContent) {
                    targetContent.classList.add('active');
                } else {
                    // Fallback para Arch se a distro não for encontrada (ou a distro padrão)
                    const fallback = commandCard.querySelector('[data-distro*="arch"]');
                    if(fallback) fallback.classList.add('active');
                }
            });
        });
    });

    // 3. Botão de Copiar
    copyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const codeBlock = button.closest('.tab-content').querySelector('code');
            const currentLang = document.querySelector('.btn-lang.active').getAttribute('data-lang');
            const t = translations[currentLang];
            
            navigator.clipboard.writeText(codeBlock.textContent.trim())
                .then(() => {
                    button.textContent = t.copied; 
                    setTimeout(() => {
                        button.textContent = t.copy; 
                    }, 1500);
                })
                .catch(err => {
                    console.error('Erro ao copiar: ', err);
                    alert('Erro ao copiar o comando.');
                });
        });
    });
    
    // Define o idioma inicial ao carregar a página
    setLanguage('pt-br');
});