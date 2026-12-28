import type { Db, FindOneAndUpdateOptions, UpdateFilter, WithId } from "mongodb";

export interface GuildData {
    id: string;
    webhooks?: {
        logs?: string;
        announcements?: string;
    }
    channels?: {
        general?: string;
    }
}

export function createGuildModel(db: Db){
    const collection = db.collection<GuildData>("guilds");
    return Object.assign(collection, {
        async create(data: GuildData){
            const result = await collection.insertOne(data);
            return {...data, _id: result.insertedId }
        },
        async get(id: string, options: FindOneAndUpdateOptions = {}): Promise<WithId<GuildData>> {
            const data = await collection.findOneAndUpdate(
                { id }, { $setOnInsert: { id } },
                { upsert: true, returnDocument: "after", ...options }
            );
            return data!;
        },
        async patch(
            id: string, 
            data: UpdateFilter<GuildData>, 
            options: FindOneAndUpdateOptions = {}
        ){
            const result = await collection.findOneAndUpdate(
                { id }, { ...data, $setOnInsert: { id } },
                { returnDocument: "after", ...options }
            )
            return result!;
        }
    })
}