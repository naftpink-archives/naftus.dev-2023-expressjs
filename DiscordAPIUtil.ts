import axios from 'axios';
import dotenv from "dotenv";

dotenv.config();

const token: String = String(process.env.DISCORD_BOT_TOKEN);
const discord_api: String = 'https://discord.com/api/v10';
const owner_id: String = String(process.env.OWNER_ID);

export function getDsc(): Promise<JSON> {
    return getInfo().then((response) => response);
}

async function getInfo(): Promise<JSON> {
    try {
        const response = await axios.get(`${discord_api}/users/${owner_id}`, { headers: {'Authorization': `Bot ${token}`}});
        const data = response.data
        if(data['avatar']) data['avatar_url'] = `https://cdn.discordapp.com/avatars/${data['id']}/${data['avatar'].startsWith('a_') ? `${data['avatar']}.gif` : `${data['avatar']}.png`}`;
        if(data['banner']) data['banner_url'] = `https://cdn.discordapp.com/banners/${data['id']}/${data['banner'].startsWith('a_') ? `${data['banner']}.gif` : `${data['banner']}.png`}`;
        data['timestamp'] = snowflakeToTimestamp(data['id']);
        return data;
    } catch (error) {
        console.log(error)
    }
    return JSON.parse('{\'error\': \'ok\'}');
}

function snowflakeToTimestamp(id: String) : number {
    const bin = (+id).toString(2);
    let unix_bin = '';
    let unix: number;
    const m = 64 - bin.length;
    unix_bin = bin.substring(0, 42-m);
    unix = parseInt(unix_bin, 2) + 1420070400000;
    return unix;
}