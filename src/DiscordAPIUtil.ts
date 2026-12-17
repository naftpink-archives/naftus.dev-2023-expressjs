import dotenv from "dotenv";

dotenv.config();

const token: string = String(process.env.DISCORD_BOT_TOKEN);
const owner_id: string = String(process.env.OWNER_ID);

const getDsc = async () => {
    const user = await fetchUserDAO(owner_id);
    return JSON.stringify({
        'avatar': getImageUrl(user.id, user.avatar, 'avatars'),
        'banner': getImageUrl(user.id, user.banner, 'banners'),
        'name': user.username
    });
}

const fetchUserDAO = async (userId: string) => {
    try {
        const response = await fetch(`https://discord.com/api/v10/users/${userId}`, {
            headers: { Authorization: `Bot ${token}` },
        });
        return await response.json();
    } catch (err) {
        return JSON.stringify("{'msg': 'error'}");
    }
}


const getImageUrl = (userId: string, image: string, type: string): string | null => {
    if (!image) {
        return null;
    }
    const prefix = image.startsWith('a_') ? 'gif' : 'png';
    return `https://cdn.discordapp.com/${type}/${userId}/${image}.${prefix}`;
}

/*const snowflakeToTimestamp = (id: String): number => {
    const bin = (+id).toString(2);
    let unix_bin = '';
    let unix: number;
    const m = 64 - bin.length;
    unix_bin = bin.substring(0, 42-m);
    unix = parseInt(unix_bin, 2) + 1420070400000;
    return unix;
}*/

export default getDsc;
