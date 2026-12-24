import { ActionRowBuilder, ButtonBuilder, ButtonStyle, ContainerBuilder, MenuActionItemBuilder, MenuActionItemStyle, OverflowMenuBuilder, OverflowMenuGroupBuilder, type InteractionReplyOptions } from "discord.js";

export function demoPanelMenu<R>(): R {
    const customId = (ctx: string) => `/demo/panel/${ctx}`;
    
    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
        new ButtonBuilder({
            customId: customId("basic/primary"),
            label: "Primary",
            style: ButtonStyle.Primary,
        }),
        new ButtonBuilder({
            customId: customId("basic/secondary"),
            label: "Secondary",
            style: ButtonStyle.Secondary,
        }),
        new ButtonBuilder({
            customId: customId("basic/success"),
            label: "Success",
            style: ButtonStyle.Success,
        }),
        new ButtonBuilder({
            customId: customId("basic/danger"),
            label: "Danger",
            style: ButtonStyle.Danger,
        }),
        new ButtonBuilder({
            customId: customId("basic"),
            label: "Opt",
            style: ButtonStyle.Secondary,
        }),
    );
    
    const row2 = new ActionRowBuilder<ButtonBuilder>().addComponents(
        new ButtonBuilder({
            customId: customId("docs"),
            emoji: "🗃️",
            style: ButtonStyle.Primary,
        }),
        new ButtonBuilder({
            customId: customId("doc"),
            emoji: "📃",
            style: ButtonStyle.Secondary,
        }),
        new ButtonBuilder({
            customId: customId(`doc/${Date.now()}`),
            emoji: "🔎",
            style: ButtonStyle.Success,
        })
    );

    const row3 = new ActionRowBuilder<ButtonBuilder>().addComponents(
        new ButtonBuilder({
            customId: customId("pattern/1"),
            label: "1 ...",
            style: ButtonStyle.Secondary,
        }),
        new ButtonBuilder({
            customId: customId("pattern/2/a"),
            label: "2 ...",
            style: ButtonStyle.Secondary,
        }),
        new ButtonBuilder({
            customId: customId("pattern/3/a/b/c"),
            label: "3 ...",
            style: ButtonStyle.Secondary,
        }),
        new ButtonBuilder({
            customId: customId("pattern"),
            label: "4 ...",
            style: ButtonStyle.Secondary,
        }),
    );
    const row4 = new ActionRowBuilder<ButtonBuilder>().addComponents(
        new ButtonBuilder({
            customId: customId("typed/audio"),
            label: "Audio",
            style: ButtonStyle.Danger,
        }),
        new ButtonBuilder({
            customId: customId("typed/image"),
            label: "Image",
            style: ButtonStyle.Danger,
        }),
        new ButtonBuilder({
            customId: customId("typed/video"),
            label: "Video",
            style: ButtonStyle.Danger,
        }),
        new ButtonBuilder({
            customId: customId("typed/UNLISTED"),
            label: "unlisted",
            style: ButtonStyle.Danger,
        }),
    );

    const overflowmenu = new OverflowMenuBuilder()
        .addGroups(new OverflowMenuGroupBuilder()
            .setLabel("Test")
            .addComponents(
                new MenuActionItemBuilder()
                    .setCustomId("overflow/test/1")
                    .setLabel("Overflow action 01")
                    .setStyle(MenuActionItemStyle.Default)
                    .setEmoji({ name: "🧪" }),
                new MenuActionItemBuilder()
                    .setCustomId("overflow/test/2")
                    .setLabel("Overflow action 02")
                    .setStyle(MenuActionItemStyle.Default)
                    .setEmoji({ name: "💚" }),
            )
        )

    const row5 = new ActionRowBuilder<ButtonBuilder | OverflowMenuBuilder>().addComponents(
        new ButtonBuilder({
            customId: customId(`multi/${Date.now()}/static/${Math.random()}`),
            label: "1",
            style: ButtonStyle.Secondary,
        }),
        new ButtonBuilder({
            customId: customId(`multi/${Date.now()}/${Math.random()*2}/${Math.random()}`),
            label: "2",
            style: ButtonStyle.Secondary,
        }),
        overflowmenu
    );

    const container = new ContainerBuilder()
        .addActionRowComponents(row)
        .addActionRowComponents(row2)
        .addActionRowComponents(row3)
        .addActionRowComponents(row4)
        .addActionRowComponents(row5);

    return ({
        flags: ["Ephemeral", "IsComponentsV2"],
        components: [container]
    } satisfies InteractionReplyOptions) as R;
}