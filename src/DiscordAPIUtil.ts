import dotenv from "dotenv";

dotenv.config();

const token: String = String(process.env.DISCORD_BOT_TOKEN);
const owner_id: String = String(process.env.OWNER_ID);

const getDsc = async () => {
    fetchUserDAO(owner_id).then((user) => {
        console.log(user)
        return JSON.stringify({
            'avatar': getImageUrl(user.id, user.avatar, 'avatars'),
            'banner': getImageUrl(user.id, user.banner, 'banners'),
            'name': user.username
        });
    });
}

const fetchUserDAO = async (userId: String) => {
    try {
        const response = await fetch(`https://discord.com/api/v10/users/${userId}`, {
            headers: { Authorization: `Bot ${token}` },
        });
        return await response.json();
    } catch (err) {
        return JSON.stringify("{'msg': 'error'}");
    }
}


const getImageUrl = (userId: String, image: String, type: String): string | null => {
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
