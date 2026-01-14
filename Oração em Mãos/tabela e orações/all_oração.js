//Definição das orações;
//Se já existir no localStorage, irá pegar de lá.
//Se não, será criado com as orações conhecidas.

let orações;
if(true){
    let o = [
        {
            nome: "Pai Nosso",
            descrição: "A oração que nosso Senhor nos ensinou.",
            texto: "<p>Pai nosso que estai no Céu, santificado seja o fosso Nome, venha a nós o vosso Reino seja feita a fossa vontade assim na terra como no Céu. O pão nosso de cada dia nós dai hoje, perdoai as nossas ofensas assim como nós perdoamos a quem nós tem ofendido, e não nós deixeis cair em tentação, mas livrai-nos do mal. Amém.</p>"
        },
        {
            nome: "Ave Maria",
            descrição: "Rezar para a Santa Mãe de Deus.",
            texto: "<p>Ave Maria, cheia de graça, o Senhor é convosco, bendita sois Vós entre as mulheres e bendito é o fruto do vosso ventre: Jesus.</p> <p>Santa Maria mãe de Deus, orgai por nós pecadores agora e na hora de nossa morte. Amém.</p>"
        },
        {
            nome: "Glória ao Pai",
            descrição: "Glorificar a Santíssima Trindade e confiar nela a salvação.",
            texto: "<p>Glória ao Pai, e ao Filho, e ao Espírito Santo, como era no princípio, agora e sempre. Amém.</p><p>O meu bom Jesus, perduai-nos e livrai-nos do fogo e do inferno. Levai as almas todas para o Céu e socorrei principalmente aquelas que mais precisarem da vossa misericórdia."
        },
        {
            nome: "Santo Anjo",
            descrição: "Dedicar um momento para nosso Anjo da Guarda.",
            texto: "<p>Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, sempre me rege, me guarde, me governe, me ilumine. Amém.</p>"
        },
        {
            nome: "Vinde Espírito Santo",
            descrição: "Uma oração interessante e legal de saber.",
            texto: "<p>Vinde Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do Vosso Amor. Enviai, Senhor, o Vosso Espírito e tudo será criado e renovareis a face da terra.</p> <p>Oremos: Ó Deus que instruíste os corações dos vossos fiéis, com a luz do Espírito Santo, fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos sempre de suas consolações. Por Cristo, Nosso Senhor. Amém.</p>"
        },
        {
            nome: "Credo",
            descrição: "Uma Reza que todo Católico deve ter em mente.",
            texto: "<p>Creio em Deus Pai todo poderoso, criador do céu e da terra, e em Jesus Cristo, seu único filho, Nosso Senhor que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos; foi crucificado, morto e sepultado; desceu a mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus, está sentado à direita de Deus Pai todo poderoso, donde há de vir a julgar os vivos e os mortos.</p> <p>Creio no Espírito Santo, na Santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na Vida Eterna. Amém.</p>"
        },
        {
            nome: "Salve Rainha",
            descrição: "Adorar, Glórificar, Contemplar e confiar a salvação na Rainha, Mãe de Cristo",
            texto: "<p>Salve Rainha, Mãe de miséricórdia, vida, doçura, esperança nossa. Salve! A Vós bradamos os degredados filhos de Eva. A Vós suspiramos, gemendo e chorando, neste vale de lágrimas. Eia pois advogada nossa. Esses Vossos olhos misericórdiosos a nós volvei. E, depois deste desterro, mostrai-nos Jesus, bendito fruto do Vosso ventre. Ó clemente, ó piedosa, ó doce sempre: Virgem Maria.</p> <p>-Rogai por nós, Santa Mãe de Deus.</p> <p>-Para que sejamos dignos das promessas de Cristo</p> <p><b>Amém</b></p>"
        }
    ]
    
    o = JSON.stringify(o);
    localStorage.setItem("orações", o);
}
orações = JSON.parse(localStorage.getItem("orações"));