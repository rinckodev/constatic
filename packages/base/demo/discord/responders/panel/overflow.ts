import { ResponderType } from "#package";
import { createResponder } from "../../index.js";

createResponder({
    customId: "/overflow/test/:value",
    types: [ResponderType.MenuActionItem], cache: "cached",
    async run(interaction, { value }) {

        await interaction.deferUpdate();
        
        console.log(interaction.customId);
        console.log("└ value:", value);
    },
});