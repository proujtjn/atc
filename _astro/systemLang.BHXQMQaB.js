import{o as ne,t as K,l as X,i as ce}from"./quaiEngine.D5LnCzkI.js";import{c as le}from"./progress.6V99C6Sr.js";import{p as Z}from"./library32.i-VT5j3m.js";import{unlocked as ue}from"./localDocs.Dzo8TUe8.js";import{b as A,h as F,d as j}from"./wallet.Ccj-5hLC.js";import{p as U}from"./preferences.Dbk5kUKn.js";const de=[["Documents","Guide des quais.pdf","Plan de correspondance · Quai nord pour la navette 12. Présenter le billet avant la fermeture du guichet."],["Images","Souvenir.jpg","Aperçu de la collection locale de photographies."],["Images","Vignette.png","Miniature de la collection de vues des habitants."],["Images","Paysage.webp","Vue de ville issue de la photothèque locale."],["Archives","Correspondance.zip","Contenu de l’archive · Guide des quais.pdf et Relève du soir.txt. Copie classée avant la migration."],["Archives","Secteur-9.bin","Format illisible. Aucun lecteur compatible sur ce poste."],["Applications","Calculatrice.exe","Raccourci fictif vers la calculatrice locale. Aucun téléchargement."],["Documents","Classeur.xlsx","Classeur de travail de Sheets, enregistré dans le navigateur."],["Documents","Groupe.pptx","Présentation officielle en lecture seule."],["Documents","Bienvenue.txt","Ce poste contient uniquement des fichiers de démonstration. Les propriétés indiquent leur emplacement."],["Documents","Relève du soir.txt","La dernière navette part après la fermeture du guichet. Penser à conserver les anciens favoris dans les archives."],["Téléchargements","YTC Suite.pkg","Partenaire indépendant · Installation simulée, aucun téléchargement."],["Archives","Inventaire 04.txt","La migration des anciens signets a laissé un dossier masqué. Affichez les éléments cachés depuis Système."],["Système","Configuration.ini","ATC OS · révision 03 · stockage navigateur · aucune permission système."]],pe={Documents:"docs",Images:"pics",Téléchargements:"downloads",Applications:"programs",Archives:"archives",Système:"os",Corbeille:"bin",".anciens":"old",Découvertes:"found"},S=()=>"2027-03-20 "+new Date().toISOString().slice(11,19);function w(i,f){try{return JSON.parse(localStorage.getItem(i)||"null")??f}catch{return f}}const x=i=>i.normalize("NFC").toLocaleLowerCase("fr");function D(i){return i.replace(/[\\/:*?"<>|\x00-\x1f]/g,"–").trim().replace(/[. ]+$/,"")||"Sans titre"}function De(i,f){const{apps:y,pinned:v,sectors:R}=JSON.parse(f),n=new Map,l=w(j,null),k=JSON.stringify(l),m=l?.version===1?l.changes:{},g=e=>[...n.values()].filter(t=>t.parent===e&&!t.removed);function h(e,t,r=""){const o=new Set(g(e).filter(b=>b.id!==r).map(b=>x(b.name))),a=t.lastIndexOf("."),p=a>0?t.slice(0,a):t,s=a>0?t.slice(a):"";let C=2;for(;o.has(x(t));)t=p+" ("+C+++")"+s;return t}function u(e,t,r,o={},a=r.split(".").pop().toLowerCase()){const p="2027-02-16 08:00:00",s={id:e,parent:t,name:r,kind:a,date:p,created:p,size:a==="folder"?0:a==="exe"?8192:Math.max(1,Math.ceil((o.text?.length||0)/512)),...o,...m[e]};return s.removed||n.set(e,s),s}function c(e,t,r,o=!1,a={}){return u(e,t,r,{locked:!0,system:o,...a},"folder")}c("pc","","Ce poste",!0),c("c","pc","C:",!0),c("bin","pc","Corbeille",!0),c("os","c","ATC_OS",!0),c("programs","c","Program Files",!0),c("data","c","ProgramData",!0),c("users","c","Users",!0),c("recovery","c","Recovery",!0),c("user","users","Client");for(const[e,t]of Object.entries({desk:"Desktop",docs:"Documents",downloads:"Downloads",pics:"Pictures",video:"Videos",appdata:"AppData"}))c(e,"user",t);for(const e of["Local","Roaming","Temp"])c(e,"appdata",e);c("archives","docs","Archives");for(const e of["System32","Drivers","Config","Logs","Resources","Updates"])c(e,"os",e,!0);function d(e,t,r,o={}){u(e+"|"+t,e,t,{text:r,locked:!0,system:!0,...o})}const P=y.filter(e=>e[0]!=="suite");if(i.installed){c("ytc","programs","YTC",!0),c("ytcDesk","desk","YTC",!0);for(const[e,t]of[["vpn","VPN"],["shop","Shop"],["suite","Gestionnaire"]])i.disabled.includes(e)||(P.push([e,t,-1]),u("ytc-"+e,"ytcDesk","YTC "+t+".lnk",{app:e,locked:!0,system:!0}));i.disabled.includes("vpn")||(d("app-vpn","connection.log",i.sessions.join(`
`)||"Aucune session enregistrée."),d("app-vpn","settings.ini",`[Relais]
region=`+["Aurélis","Vesper","Méridian"][i.region]+`
auto=`+i.auto))}for(const[e,t,r]of P){const o=D(t);c("app-"+e,r===-1?"ytc":"programs",h(r===-1?"ytc":"programs",o),!0),d("app-"+e,(r===-1?"YTC_":"")+o.replaceAll(" ","_")+".exe","Lanceur virtuel de "+o,{app:e}),(v.includes(e)||r!==-1)&&u("quick-"+e,v.includes(e)?"desk":"group-"+r,o+".lnk",{app:e,locked:!0})}R.forEach((e,t)=>c("group-"+t,"desk",D(e),!0));const M=w("atc:exploration",{});Array.isArray(M.found)&&le(new Set(M.found),new Set(Array.isArray(M.clues)?M.clues:[]))&&u("anomalies","desk","Bureau des anomalies.lnk",{app:"archives/anomalies",locked:!0,secret:!0}),u("home","desk","Fichiers.lnk",{target:"docs",locked:!0}),u("computer","desk","Ce poste.lnk",{target:"pc",locked:!0}),d("System32","billing.dll","Module de facturation · validation locale et enregistrement des reçus. Relais manuel en cas de panne."),d("Resources","icons.dll","Bibliothèque des pictogrammes ATC OS."),d("System32","kernel.sys",`ATC OS 3.2 · noyau de simulation
Volume C en ligne. Écriture limitée au profil Client.`),d("System32","desktop.exe","Retour à la session Client",{app:"@desk"}),d("System32","windowmanager.dll","Gestion des fenêtres · empilement, réduction, restauration et tâches actives."),d("Drivers","display.sys","Affichage virtuel · mode bureau et navigation tactile automatique."),d("Config","security.cfg",`[Droits]
Client=standard
System32=lecture
Récupération=autorisée`),d("Config","permissions.ini",`[Profil]
nom=Client
volume=C:
partage=non`,{hidden:!0}),d("data","applications.json",JSON.stringify(P.map(([,e])=>e),null,2)),d("Logs","boot.log",`08:00:00  Montage C: OK
08:00:01  Profil Client chargé
08:00:02  `+P.length+" lanceurs disponibles."),d("Logs","activity.log",i.history.join(`
`)||"Journal vide."),d("Updates","update.log",`3.0  Session locale
3.1  Gestion des commandes
3.2  Migration des répertoires utilisateur. Les anciens signets restent en place.`),d("Resources","license.txt","Licence de démonstration ATC OS. Usage fictif local. Aucune synchronisation distante."),d("recovery","Maintenance.txt","En cas de service indisponible, ouvrir ATC_OS puis choisir Récupération gratuite. Les reçus sont conservés."),d("Local","cache.cfg",`[Miniatures]
source=Pictures
mode=à la demande`,{hidden:!0}),d("Roaming","profile.ini",`[Session]
accueil=Desktop
langue=fr`),u("tmp","Temp","session.tmp",{text:"Espace de travail temporaire.",hidden:!0}),u("help","docs","Notice.txt",{text:"Double-cliquez sur un fichier ou touchez son icône. Ctrl permet de sélectionner plusieurs éléments. Utilisez le menu ⋯ pour les autres actions. Les raccourcis suivent vos déplacements."}),u("intranet","docs","Annuaire.html",{app:"annuaire"}),u("guide","video","Visite.mp4",{text:"Découverte du poste · animation de démonstration",size:1824});for(const[e,[t,r,o]]of de.entries()){const a="original-"+e,p=pe[t],s=r.split(".").pop(),C={exe:"calculatrice",xlsx:"sheets",pptx:"slides",pkg:"suite"}[s],b=["jpg","png","webp"].indexOf(s),N=u(a,p,r,{text:o,size:7*(e+1),app:C,...b>=0?{app:"photos",hash:"#file-"+Z[b].id}:{},locked:["os","programs"].includes(p),system:p==="os"});!l&&i.trash.includes(r)&&!N.system&&Object.assign(N,m[a]={parent:"bin",previous:p,origin:Q(p),trash:"2027-03-16 08:00:00"})}for(const[e,t]of[["Vues de Soléane","#veloria-c01"],["Héliogare","#nivoris-c07"]])u(t,"pics",e+".lnk",{app:"atlas",hash:t});for(const e of Z){const t="album-"+e.album;n.has(t)||c(t,"pics",D(e.album));const r=e.date.replace("T"," ");u("pic-"+e.id,t,e.path.split("/").pop(),{app:"photos",hash:"#file-"+e.id,text:e.alt,size:Math.round(e.width*e.height/4096),date:r,created:r})}for(const e of ne())e.refund||u(e.id,"downloads",D(e.label)+"-"+e.id.slice(-5)+".txt",{text:e.label+" · "+e.id+" · "+e.total+" ct CHF · "+K("Collection virtuelle|Virtual collection|Colección virtual")});if(X(i,4)){const e=ce(i).find(t=>t.k===4)?.v||0;for(let t=0;t<X(i,4);t++)u("mirage-"+t,"docs",["Miroir","Reflet","Copie"][e]+" "+(t+1)+".txt",{locked:!0,size:0,text:"A17 · "+K("Relire le plan du hall|Read the hall plan|Consultar el plano")})}i.hidden&&(c("old","os",".anciens",!0,{secret:!0}),u("legacy-browser","old","Navigateur des anciens signets.lnk",{locked:!0,secret:!0,system:!0,hidden:!0}));const G=ue();if(G.length){c("found","docs","Découvertes",!0,{secret:!0});for(const[e,t]of G.entries())u("found-"+t.id+"-"+e,"found",D(t.title)+".html",{app:t.id,owner:t.owner,secret:!0,locked:!0})}for(const[e,t]of Object.entries(m))e.startsWith("u-")&&!t.removed&&n.set(e,t);const J=w("atc:writer",[]);for(const e of Array.isArray(J)?J:[]){if(!e||typeof e.id!="string"||typeof e.name!="string"||typeof e.text!="string")continue;const t="writer-"+e.id,r=m[t]?.parent||"docs",o=h(r,D(e.name).replace(/\.docx$/i,"")+".docx");u(t,r,o,{app:"writer",hash:"#"+e.id,writer:e.id,text:e.text,size:Math.max(1,Math.ceil(e.text.length/512))})}for(const e of Object.keys(A)){const t=n.get(e);t&&(t.locked=!1)}const H=w("atc:error32",[]);d("Logs","errors.log",[...F(m).map(e=>A[e][3]),...H].join(`
`)||"Aucune anomalie détectée.");function te(e){for(const t of e)A[t]&&delete m[t];V()}function E(e){const t=[];for(;n.has(e)&&!t.some(r=>r.id===e);){const r=n.get(e);t.unshift(r),e=r.parent}return t}function T(e){const t=E(e);return t[0]?.id==="pc"&&t.every((r,o)=>!r.removed&&(i.hidden||!r.hidden)&&(r.id!=="bin"||o>=t.length-2))}function Q(e){const t=E(e);return t[1]?.id==="c"&&t.shift(),t.map(r=>r.name).join("\\")+(t.at(-1)?.kind==="folder"?"\\":"")}function re(e){const t=e.trim().replaceAll("/","\\").split("\\").filter(Boolean);if(!t.length)return;x(t[0])==="ce poste"&&t.shift();let r="pc";for(const o of t){const a=g(r).find(p=>x(p.name)===x(o)&&T(p.id)&&!p.secret);if(!a||a.parent==="bin")return;r=a.id}return n.get(r)}function V(){const e=localStorage.getItem(j);if(e&&!l)throw Error("Sauvegarde illisible, original conservé.");if(e&&k!==e)throw Error("Disque modifié ailleurs. Actualisez.");if(l&&l.version!==1)throw Error("Version de sauvegarde incompatible.");const t=F(JSON.parse(e||"{}").changes||{}),r=F(m);localStorage.setItem(j,JSON.stringify({version:1,changes:m}));const o=[...r.filter(a=>!t.includes(a)).map(a=>S()+" · "+A[a][1]+" · "+A[a][3]),...t.filter(a=>!r.includes(a)).map(a=>S()+" · "+A[a][1]+" rétabli")];if(o.length)try{localStorage.setItem("atc:error32",JSON.stringify([...o,...H].slice(0,100)))}catch{}}if(!l&&i.trash.length)try{V()}catch{}function W(e,t){Object.assign(e,t,{date:S()}),m[e.id]={...m[e.id],...t,date:e.date}}function z(e,t,r,o={}){const a="u-"+crypto.randomUUID(),p=u(a,e,h(e,t),{...o,created:S(),date:S()},r);return m[a]=p,p}function _(e){const t=n.get(e);if(!t||!T(e)||t.kind!=="folder"||t.system||t.secret||t.parent==="bin")throw Error("Choisissez un dossier accessible du profil Client.")}function q(e){return[e,...e.kind==="folder"?g(e.id).flatMap(q):[]]}function ie(e,t,r){(r!=="move"||!T(t)||e.some(s=>A[s.id]?.[0]!==t))&&_(t);for(const s of e){if(r==="copy"&&q(s).some(C=>C.system))throw Error("Copie système réservée à Recovery.");if(s.parent==="bin"||s.secret||!T(s.id))throw Error("Élément indisponible.");if(r!=="link"&&(s.locked||E(t).includes(s)))throw Error("Élément protégé ou déplacement dans son propre dossier.")}const o=w("atc:writer",[]);let a=!1;function p(s,C){if(s.writer){const I=o.find(oe=>oe.id===s.writer);if(!I)throw Error("Document introuvable.");const $=crypto.randomUUID(),se=h(C,s.name).replace(/\.docx$/i,"");o.push({...I,id:$,name:se}),a=!0,m["writer-"+$]={parent:C,date:S(),created:S()};return}const{id:b,name:N,parent:he,kind:L,created:ve,date:ge,...ae}=s,O=z(C,N,L,ae);if(L==="folder")for(const I of g(b))p(I,O.id);L==="xlsx"&&(O.hash="#"+O.id,localStorage.setItem("atc:sheets:"+O.id,localStorage.getItem("atc:sheets"+(s.hash?":"+b:""))||'{"cells":{},"bold":[]}'))}for(const s of e)r==="link"?z(t,s.name.replace(/\.lnk$/i,"")+".lnk","lnk",{target:s.target||s.id}):r==="copy"?p(s,t):s.parent!==t&&W(s,{parent:t,...s.writer?{}:{name:h(t,s.name)}});a&&localStorage.setItem("atc:writer",JSON.stringify(o))}return{repair:te,issues:F(m),nodes:n,children:g,chain:E,path:Q,resolve:re,visible:T,commit:V,patch:W,unique:h,create:z,checkDest:_,tree:q,transfer:ie}}const me=`Mode évaluation. Continuer gratuitement pour cette session ?|Evaluation mode. Continue for free this session?|Modo de evaluación. ¿Continuar gratis esta sesión?
Flèches pour déplacer|Arrow keys to move|Flechas para mover
Maj + flèches pour redimensionner|Shift + arrows to resize|Mayús + flechas para cambiar el tamaño
Entrée pour agrandir|Enter to maximize|Intro para maximizar
Alt + Début pour le bureau|Alt + Home for desktop|Alt + Inicio para el escritorio
Alt + Fin pour les fenêtres|Alt + End for windows|Alt + Fin para las ventanas
Chemin introuvable ou inaccessible. Vérifiez le nom du dossier.|Path unavailable. Check the folder name.|Ruta no disponible. Verifica el nombre de la carpeta.
Emplacement introuvable ou inaccessible.|Location unavailable.|Ubicación no disponible.
Destination indisponible. Vérifiez la corbeille.|Destination unavailable. Check the recycle bin.|Destino no disponible. Revisa la papelera.
Nouveau nom|New name|Nuevo nombre
Nom du dossier|Folder name|Nombre de la carpeta
Ce nom existe déjà dans ce dossier.|This name already exists in this folder.|Ese nombre ya existe en la carpeta.
Chemin du dossier de destination|Destination folder path|Ruta de la carpeta de destino
Presse-papiers vide ou source absente.|Empty clipboard or missing source.|Portapapeles vacío o falta el origen.
Sélectionnez un élément.|Select an item.|Selecciona un elemento.
Sélectionnez un fichier ou un dossier.|Select a file or folder.|Selecciona un archivo o carpeta.
Nom invalide. Évitez les caractères réservés et les points finaux.|Invalid name. Avoid reserved characters and trailing dots.|Nombre no válido. Evita caracteres reservados y puntos finales.
Document introuvable.|Document not found.|Documento no encontrado.
Élément protégé. Les fichiers de récupération restent disponibles.|Protected item. Recovery files remain available.|Elemento protegido. Los archivos de recuperación siguen disponibles.
Composant système. Cette action peut interrompre des services ATC OS. Réparation gratuite via ATC Recovery. Continuer ?|System component. Services may stop. Free repair with ATC Recovery. Continue?|Componente del sistema. Puede interrumpir servicios. Reparación gratuita con ATC Recovery. ¿Continuar?
Supprimer définitivement ces éléments virtuels ? Les composants système restent réinstallables.|Permanently delete these virtual items? System components can be reinstalled.|¿Eliminar estos elementos virtuales? Puedes reinstalar los componentes del sistema.
Effacer définitivement les sauvegardes ATC locales, découvertes, préférences et reçus fictifs inclus ?|Permanently erase all local ATC saves, discoveries, preferences and fictional receipts?|¿Eliminar todas las partidas locales, descubrimientos, preferencias y recibos ficticios?
Supprimer définitivement|Permanently delete|Eliminar definitivamente
Réinitialisation complète du jeu|Reset entire game|Restablecer toda la partida
Réparer les applications|Repair apps|Reparar aplicaciones
Réinstaller le composant|Reinstall component|Reinstalar componente
Restaurer depuis la corbeille|Restore from recycle bin|Restaurar desde la papelera
Restaurer tous les composants gratuitement|Restore all components for free|Restaurar todos los componentes gratis
Redémarrer ATC OS|Restart ATC OS|Reiniciar ATC OS
ACCÈS RAPIDE|QUICK ACCESS|ACCESO RÁPIDO
VOLUMES|DRIVES|UNIDADES
Journal local|Local log|Registro local
Archives|Archives|Archivos históricos
Découvertes|Discoveries|Descubrimientos
Nouveau message|New message|Nuevo mensaje
Réception|Inbox|Recibidos
Brouillons|Drafts|Borradores
Envoyés|Sent|Enviados
Envoyer|Send|Enviar
Répondre|Reply|Responder
Nom du document|Document name|Nombre del documento
Texte du document|Document text|Texto del documento
Commencez à écrire…|Start writing…|Empieza a escribir…
Gras|Bold|Negrita
Formule|Formula|Fórmula
Diaporama|Slideshow|Presentación
← Précédente|← Previous|← Anterior
Suivante →|Next →|Siguiente →
Toutes les catégories|All categories|Todas las categorías
Rechercher un produit|Find a product|Buscar un producto
Explorer la collection|Explore collection|Explorar la colección
Ajouter au panier|Add to cart|Añadir al carrito
Conditions de confidentialité|Privacy terms|Condiciones de privacidad
Rétablir gratuitement|Restore for free|Restablecer gratis
Réduire les effets visuels|Reduce visual effects|Reducir efectos visuales
Rétablir les effets visuels|Restore visual effects|Restaurar efectos visuales
Désinstaller la suite|Uninstall suite|Desinstalar conjunto
Requête|Query|Consulta
Entreprise, article, produit…|Company, article, product…|Empresa, artículo, producto…
Recherche interne|Internal search|Búsqueda interna
Fermer ×|Close ×|Cerrar ×
Mode de recherche|Search mode|Modo de búsqueda
Approfondie|Advanced|Avanzada
Entreprise|Company|Empresa
Catégorie|Category|Categoría
Recherches internes sur cet appareil|Internal searches on this device|Búsquedas internas en este dispositivo
Tous les mots dans les pages publiques. Les filtres sont gratuits.|All words in public pages. Filters are free.|Todas las palabras en páginas públicas. Filtros gratuitos.
Inclut les variantes, les termes proches et les correspondances partielles.|Includes variations, related terms and partial matches.|Incluye variantes, términos cercanos y coincidencias parciales.
Crédit fictif obligatoire. Envoi à Google uniquement après clic sur le lien externe.|Fictional credit required. Sent to Google only when you click the external link.|Crédito ficticio obligatorio. Solo se envía a Google al pulsar el enlace externo.
Règles|Rules|Reglas
Suivant|Next|Siguiente
Retour au catalogue|Back to catalog|Volver al catálogo
Imprimer|Print|Imprimir
Reprendre|Resume|Reanudar
Abandonner|Give up|Abandonar
Confirmer|Confirm|Confirmar
Calculer|Calculate|Calcular
Réinitialiser|Reset|Restablecer
Paramètres|Settings|Ajustes
Réglages|Settings|Ajustes
Bureau|Desktop|Escritorio
‹ Bureau|‹ Desktop|‹ Escritorio
⠿ Bureau|⠿ Desktop|⠿ Escritorio
Retour au bureau|Back to desktop|Volver al escritorio
Retour au bureau ATC OS|Back to ATC OS desktop|Volver al escritorio ATC OS
Accès rapide|Quick access|Acceso rápido
Fichiers|Files|Archivos
Ce poste|This PC|Este equipo
Dossiers|Folders|Carpetas
Univers entièrement fictif et satirique|Fictional and satirical universe|Universo ficticio y satírico
Toutes les applications|All apps|Todas las aplicaciones
Applications|Apps|Aplicaciones
Toutes|All|Todas
Administration|Administration|Administración
Vie & famille|Life & family|Vida y familia
Industrie|Industry|Industria
Médias & loisirs|Media & leisure|Medios y ocio
Utilitaires|Utilities|Utilidades
Rechercher|Search|Buscar
Recherche|Search|Búsqueda
Rechercher une application|Search apps|Buscar aplicaciones
Rechercher une application…|Search apps…|Buscar aplicaciones…
Aucun résultat.|No results.|Sin resultados.
Fenêtres ouvertes|Open windows|Ventanas abiertas
Aucune fenêtre ouverte.|No open windows.|No hay ventanas abiertas.
Agrandir|Maximize|Maximizar
Restaurer|Restore|Restaurar
Réduire|Minimize|Minimizar
Fermer|Close|Cerrar
Ouvrir la page directement|Open page directly|Abrir página directamente
Gestionnaire YTC|YTC Manager|Gestor YTC
Bureau des anomalies|Anomaly desk|Oficina de anomalías
● VPN|● VPN|● VPN
YTC VPN connecté|YTC VPN connected|YTC VPN conectado
Ouvrir l’emplacement|Open location|Abrir ubicación
Retirer du bureau|Remove from desktop|Quitar del escritorio
Annuler|Cancel|Cancelar
Fermer la notification|Dismiss notification|Cerrar notificación
Voir PMTF|View PMTF|Ver PMTF
Publicité fictive · Un fauteuil de plus pour vos réunions ?|Fictional ad · One more chair for your meetings?|Anuncio ficticio · ¿Otro sillón para tus reuniones?
Commande confirmée|Order confirmed|Pedido confirmado
Navigation privée suspendue|Private browsing suspended|Navegación privada suspendida
Navigation privée rétablie|Private browsing restored|Navegación privada restaurada
Bureau introuvable · Ouvrir ATC Recovery|Desktop missing · Open ATC Recovery|Escritorio no disponible · Abrir ATC Recovery
Calculatrice|Calculator|Calculadora
Calendrier|Calendar|Calendario
Succès|Achievements|Logros
Répertoire|Directory|Directorio
Annuaire|Directory|Directorio
Partenaires|Partners|Socios
Simulateurs|Simulators|Simuladores
Actualiser|Refresh|Actualizar
Dossier vide.|Empty folder.|Carpeta vacía.
Corbeille|Recycle bin|Papelera
Vider la corbeille|Empty recycle bin|Vaciar papelera
Afficher les éléments cachés|Show hidden items|Mostrar elementos ocultos
Masquer les éléments cachés|Hide hidden items|Ocultar elementos ocultos
Ouvrir|Open|Abrir
Déplacer vers…|Move to…|Mover a…
Dupliquer|Duplicate|Duplicar
Propriétés|Properties|Propiedades
Renommer|Rename|Cambiar nombre
Coller|Paste|Pegar
Copier|Copy|Copiar
Couper|Cut|Cortar
＋ Dossier|＋ Folder|＋ Carpeta
Sélection|Select|Seleccionar
Terminer|Done|Terminar
⋯ Actions|⋯ Actions|⋯ Acciones
▦ Grille|▦ Grid|▦ Cuadrícula
☷ Détails|☷ Details|☷ Detalles
Nom|Name|Nombre
Type|Type|Tipo
Taille|Size|Tamaño
Modification|Modified|Modificación
Adresse|Address|Dirección
Rechercher ici|Search here|Buscar aquí
Téléchargements|Downloads|Descargas
Système|System|Sistema
À la corbeille|Move to bin|Mover a la papelera
Envoyer vers le bureau|Send to desktop|Enviar al escritorio
Créer un raccourci|Create shortcut|Crear acceso directo
Raccourci sur le bureau|Desktop shortcut|Acceso directo en el escritorio
Nouveau|New|Nuevo
Enregistrer|Save|Guardar
Retour|Back|Volver
Accueil|Home|Inicio
Catalogue|Catalog|Catálogo
Commandes|Orders|Pedidos
Assistance|Support|Ayuda
Historique|History|Historial
Tous|All|Todos
Favoris|Favorites|Favoritos
Aujourd’hui|Today|Hoy
Semaine|Week|Semana
Mois|Month|Mes
Précédente|Previous|Anterior
Suivante|Next|Siguiente
Réessayer|Retry|Reintentar
Page introuvable|Page not found|Página no encontrada
Recommencer|Restart|Reiniciar
Jouer|Play|Jugar
Rejouer|Play again|Volver a jugar
Commencer|Start|Empezar
Arrêter|Stop|Detener
Lecture|Play|Reproducir
Effacer|Clear|Borrar
Récupération gratuite|Free recovery|Recuperación gratuita
Accepter la simulation|Accept simulation|Aceptar simulación
Accepter le financement fictif|Accept fictional financing|Aceptar financiación ficticia
Installer YTC Suite|Install YTC Suite|Instalar YTC Suite
Vérifier les mises à jour|Check for updates|Buscar actualizaciones
Réparer|Repair|Reparar
Connecter|Connect|Conectar
Déconnecter|Disconnect|Desconectar
Aucune recherche interne confirmée.|No confirmed internal searches.|No hay búsquedas internas confirmadas.
Recherche standard|Standard search|Búsqueda estándar
Recherche approfondie|Deep search|Búsqueda avanzada
Mes comptes|My accounts|Mis cuentas
Cartes|Cards|Tarjetas
Crédits|Loans|Créditos
Placements|Investments|Inversiones
Frais|Fees|Comisiones
Centre d’aide|Help center|Centro de ayuda
Mon compte démo|My demo account|Mi cuenta de demostración
Vue des comptes|Account overview|Resumen de cuentas
Applications installées|Installed apps|Aplicaciones instaladas
Ouvrir le gestionnaire YTC|Open YTC Manager|Abrir el gestor YTC
Simulation fictive · Aucun paiement réel|Fictional simulation · No real payment|Simulación ficticia · Sin pagos reales
Univers entièrement fictif et satirique · Simulation locale sans paiement réel|Fictional satire · Local simulation without real payments|Sátira ficticia · Simulación local sin pagos reales`.split(`
`).map(i=>i.split("|")),B=new Map(me.map(i=>[i[0],i]));function Y(i,f=U().lang){if(f==="fr")return i;const y=f==="en"?1:2;return B.has(i)?B.get(i)[y]:i.startsWith("⚠ ATC Recovery")?i:i.startsWith("Fermer ")?B.get("Fermer")[y]+" "+Y(i.slice(7),f):i.includes(" · ")?i.split(" · ").map(v=>Y(v,f)).join(" · "):i}const ee=new WeakMap;function fe(i,f){if(i.body.dataset.route==="parametres")return;const v=i.body.classList.contains("os")?"button,a,.satire,.deskLabel,#panelName,.windowbar strong,#notices span,#emptyApps,input,iframe":"button,a,summary,header h1,nav strong,.fm32 .heading32 h2,#previous p,.columns32 button,.banking h2,.fm32 .side32 small,.fm32 .cap strong,.fm32 p,#modeHelp,#recent b,#filters label,#searchNow span,.searchTop h1,input,textarea,select,#searchApp [aria-label]";function R(n,l,k){const m=ee.get(n)||new Map,g=m.get(l),h=g&&k===g[1]?g[0]:k,u=Y(h.trim(),f),c=h.replace(h.trim(),()=>u);k!==c&&(l?n.setAttribute(l,c):n.nodeValue=c),m.set(l,[h,c]),ee.set(n,m)}for(const n of i.querySelectorAll(v))if(!n.closest("[data-virtual],.row,.filename,.paper,[contenteditable],#library,#previous,.reading02,[data-find],[data-code],[data-game]")){for(const l of["title","aria-label","placeholder"])n.hasAttribute(l)&&R(n,l,n.getAttribute(l));for(const l of n.childNodes)l.nodeType===3&&l.nodeValue?.trim()&&R(l,"",l.nodeValue)}}function ke(i){let f=!1;const y=()=>{f||U().lang==="fr"||(f=!0,queueMicrotask(()=>{f=!1,i.body&&fe(i,U().lang)}))},v=new MutationObserver(R=>{R.some(n=>n.type==="attributes"||n.addedNodes.length||n.type==="characterData")&&y()});v.observe(i.body,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["title","aria-label","placeholder"]}),y(),i.defaultView?.addEventListener("pagehide",()=>v.disconnect(),{once:!0})}export{de as a,x as b,D as c,De as d,pe as f,w as j,fe as l,ke as o,S as s,Y as t};
