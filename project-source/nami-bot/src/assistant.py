"""Small offline intent router for a future N.A.M.I robot integration."""

from dataclasses import dataclass
from typing import Callable


@dataclass(frozen=True)
class Intent:
    name: str
    response: str


INTENTS = (
    (("hello", "hi", "hey"), Intent("greeting", "Hello! How can I help?")),
    (("status", "how are you"), Intent("status", "I'm ready for a command.")),
    (("help", "commands"), Intent("help", "Try: hello, status, help, or quit.")),
)


def respond(message: str) -> Intent:
    normalized = " ".join(message.strip().lower().split())
    if not normalized:
        return Intent("empty", "Please enter a command.")
    for phrases, intent in INTENTS:
        if normalized in phrases:
            return intent
    return Intent("unknown", "I don't recognize that command yet. Type 'help'.")


def run(
    input_fn: Callable[[str], str] = input,
    output_fn: Callable[[str], None] = print,
) -> None:
    output_fn("N.A.M.I offline demo. Type 'quit' to exit.")
    while True:
        message = input_fn("> ")
        if message.strip().lower() in {"quit", "exit"}:
            output_fn("Goodbye.")
            return
        intent = respond(message)
        output_fn(f"[{intent.name}] {intent.response}")


if __name__ == "__main__":
    run()
