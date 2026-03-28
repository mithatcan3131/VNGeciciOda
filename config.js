var config = {
    "token": "MTE4Njc0MzE5MDc0OTk3MDQzMg.G9AoYg.RUX6NVYGBsZbwITKYfWxzluAa0l6-FxIFxGVoM",
    "guild": "1185712049108562000",
    "HUBtxtChannelID": "1200875999345262673",
    "HUBvcChannelID": "1487040367634284564",
    "DefaultRoleID": "1200504002161422336",
    "categoryID": "1200876342212837396",
    "status": "online",
    "enable_slash": true,
    "prefix": "]",
    "owners": [
        "342383396154114049"
    ]
}
//use env
config.token = process.env.TOKEN || 'MTE4Njc0MzE5MDc0OTk3MDQzMg.G9AoYg.RUX6NVYGBsZbwITKYfWxzluAa0l6-FxIFxGVoM'
config.guild = process.env.SERVER_ID || '1185712049108562000'
config.HUBvcChannelID = process.env.HUB_ID || '1487040367634284564'
config.DefaultRoleID = process.env.ROLE_ID || '1200504002161422336'
config.categoryID = process.env.CATEGORY_ID || '1200876342212837396'
config.prefix = process.env.PREFIX || ']'
config.owners = process.env.OWNERS ? process.env.OWNERS.split(',') : null || ['342383396154114049']

module.exports = { config }
