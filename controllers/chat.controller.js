import agent from "../agent/emailAgent.js";

const chatController = {
  chat:  async (req, res) => {

  const { message } = req.body;

  try {

    const response = await agent.invoke({
      messages: [
        {
          role: "user",
          content: message,
        },
      ],
    });

    const lastMessage = response.messages[response.messages.length - 1];

    res.json({
      reply: lastMessage.content,
    });

  } catch (error) {
    console.error("AGENT ERROR:", error);

    res.status(500).json({
      reply: "Agent failed",
      error: error.message,
    });

  }
}};

export default chatController;