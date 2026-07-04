from gateway.run import _gateway_fast_path_route


def test_whatsapp_general_chat_uses_fast_path():
    route = _gateway_fast_path_route("hey what do you think about this?", "whatsapp")

    assert route is not None
    assert route["kind"] == "general_chat"
    assert route["enabled_toolsets"] == []
    assert route["max_iterations"] == 2
    assert route["reasoning_config"] == {"enabled": True, "effort": "minimal"}


def test_whatsapp_tool_tasks_stay_on_normal_route():
    messages = [
        "deploy zila portal",
        "run npm test",
        "search the internet for semantic router",
        "https://github.com/alexgreensh/token-optimizer",
        "/new",
        "fix src/routes/career/+page.svelte",
    ]

    for message in messages:
        assert _gateway_fast_path_route(message, "whatsapp") is None


def test_fast_path_is_whatsapp_only():
    assert _gateway_fast_path_route("hey", "telegram") is None
