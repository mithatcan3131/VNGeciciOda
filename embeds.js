const { Client, PermissionsBitField, Permissions, TextInputComponent, MessageSelectMenu, UserSelectMenuBuilder, GatewayIntentBits, SlashCommandBuilder, PermissionFlagsBits, ChannelType, RoleSelectMenuBuilder, ButtonBuilder, ActionRowBuilder, EmbedBuilder } = require('discord.js')
const { config } = require('./config')


/*---------------------------------------------------------------------------------------------------------
 * The BOT was created by lars. I hope those who use this BOT will keep the flooter part.
 * The Author can be changed at will. If there are any improvements needed, please open a Pullrequest on Github.
 * Thank you.
 */
const flooter = {
    "text": "ViestNetwork özel sesli sohbet asistanı",
    "iconURL": "https://cdn.discordapp.com/attachments/920732721981038712/986987686751506512/-1.jpg"
}
//----------------------------------------------------------------------------------------------------------

const Author = {
    name: "ViestNetwork özel sesli sohbet asistanı",
    iconURL: "https://cdn.discordapp.com/attachments/920732721981038712/986987686751506512/-1.jpg"
}

const HubEmbed = new EmbedBuilder()
    .setTitle(`Geçici özel sesli sohbet`)
    .setColor(0x00B9FF)
    .setDescription(
        `<#${config.HUBvcChannelID}> kanalına katılarak kendi geçici sesli odanızı oluşturabilirsiniz, oda sahibi siz olursunuz. Varsayılan olarak görünürdür, izinleri açmak için butonları kullanmanız gerekir!`,
    )
    .setFooter(flooter)

const AdminForceDelete = new EmbedBuilder()
    .setTitle(`Yönetici silme komutu kullandı!`)
    .setDescription(`Kanal $timeLeft içinde silinecek.`)
    .setColor(0xe80000)
    .setFooter(flooter)

const consoleembed = new EmbedBuilder()
    .setTitle("Geçici özel sesli oda kontrol paneli")
    .setDescription("**Aşağıdaki butonları kullanarak hızlıca ayarları değiştirebilirsiniz!**\n\nButon açıklamaları:\n\n`Lock/Unlock` → Odayı kilitler/açar (sadece whitelist olanlar girer)\n`Hide/Unhide` → Odayı gizler/gösterir\n`Mute/Unmute` → Yeni gelenleri susturur (whitelist hariç)\n`Ban/Unban` → Kullanıcıyı odaya girişten engeller\n`Whitelist/Remove` → Beyaz listeye ekler/çıkarır\n`Limit` → Odaya katılabilecek kişi sayısını sınırlar\n`Change Owner` → Oda sahipliğini devreder\n`Change Name` → Oda ismini değiştirir\n`Get Mention` → Davet linki alır ve paylaşır\n\nNot: Sahiplik devredildiğinde önceki tüm izinler sıfırlanır!")
    .setColor(0x00B9FF)
    .setFooter(flooter)

const Whitelisttembed = new EmbedBuilder()
    .setTitle('Beyaz liste')
    .setColor(0xaf40de)
    .setAuthor(Author)

const banliste = new EmbedBuilder()
    .setTitle('Yasaklı listesi')
    .setColor(0xaf40de)
    .setAuthor(Author)

const predelete_Cancel = new EmbedBuilder()
    .setTitle("Silme iptal edildi!")
    .setDescription(`Planlanan silme işlemi iptal edildi!`)
    .setColor(0x02cf21)
    .setAuthor(Author)

const predelete = new EmbedBuilder()
    .setTitle("Silme planlandı!")
    .setDescription(`Oda sahibi $tempVcId kanalını silmeye karar verdi.\nKanal $timeLeft içinde silinecek.\nİptal etmek için tekrar DeleteVC butonuna bas.`)
    .setColor(0xff0000)
    .setAuthor(Author)

const ownerLeave = new EmbedBuilder()
    .setTitle("Oda sahibi kanaldan ayrıldı")
    .setDescription(`Oda sahibi $tempVcId kanalından ayrıldı.\nKanal $timeLeft içinde silinecek.\nİptal etmek için tekrar kanala gir.`)
    .setColor(0x00B9FF)
    .setFooter(flooter)
    .setAuthor(Author)

const ownerLeavegivenext = new EmbedBuilder()
    .setTitle("Oda sahibi kanaldan ayrıldı")
    .setDescription(`Oda sahibi $tempVcId kanalından ayrıldı.\nYeni sahip $timeLeft içinde atanacak, kimse yoksa kanal silinecek.\nİptal etmek için tekrar kanala gir.`)
    .setColor(0x00B9FF)
    .setFooter(flooter)
    .setAuthor(Author)

const NewOwner = new EmbedBuilder()
    .setTitle("Yeni oda sahibi!")
    .setDescription(`Önceki sahip 3 dakika boyunca gelmedi.\nYeni oda sahibi: $user\n\nKontrol panelini bulamazsan $command komutunu kullan.`)
    .setColor(0x00B9FF)
    .setFooter(flooter)
    .setAuthor(Author)


module.exports = {
    embedFlooter: flooter,
    template_createHubEmbed: HubEmbed,
    template_adminDeleteEmbed: AdminForceDelete,
    template_controlsEmbed: consoleembed,
    template_whitelist_Embed: Whitelisttembed,
    template_banlist_Embed: banliste,
    template_CancelPreDelete_Embed: predelete_Cancel,
    template_predelete_Embed: predelete,
    template_ownerLeave_Embed: ownerLeave,
    template_ownerLeaveNext_Embed: ownerLeavegivenext,
    template_ownerNew_Embed: NewOwner,
}