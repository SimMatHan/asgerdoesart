#!/usr/bin/env bash
# PreToolUse-hook (Bash): håndhæver workflow-reglerne i CLAUDE.md.
# - Ingen commit mens den aktive branch er main
# - Ingen push til main
# - Ingen merge af PR'er (det gør Simon)
# Asgers ændringer via Keystatic går uden om dette (de sker ikke i Claude Code).
# Exit 2 = bloker kaldet; stderr vises for Claude.

input=$(cat)
cmd=$(printf '%s' "$input" | jq -r '.tool_input.command // empty')
dir=$(printf '%s' "$input" | jq -r '.cwd // empty')
[ -z "$cmd" ] && exit 0

branch=$(git -C "${dir:-.}" branch --show-current 2>/dev/null)

block() {
	echo "Blokeret af .claude/hooks/beskyt-main.sh: $1 Opret en branch og åbn en PR i stedet (se CLAUDE.md)." >&2
	exit 2
}

if printf '%s' "$cmd" | grep -Eq '(^|[^[:alnum:]_-])gh[[:space:]]+pr[[:space:]]+merge'; then
	block "PR'er merges af Simon, ikke af Claude."
fi

if printf '%s' "$cmd" | grep -Eq '(^|[^[:alnum:]_-])git([[:space:]]+-C[[:space:]]+[^[:space:]]+)?[[:space:]]+commit'; then
	[ "$branch" = "main" ] && block "commit på main er ikke tilladt."
fi

if printf '%s' "$cmd" | grep -Eq '(^|[^[:alnum:]_-])git([[:space:]]+-C[[:space:]]+[^[:space:]]+)?[[:space:]]+push'; then
	push_part=$(printf '%s' "$cmd" | grep -Eo 'git([[:space:]]+-C[[:space:]]+[^[:space:]]+)?[[:space:]]+push[^;&|]*')
	if printf '%s' "$push_part" | grep -Eq '(^|[[:space:]:+])main([[:space:]]|$)'; then
		block "push til main er ikke tilladt."
	fi
	# 'git push' uden eksplicit branch pusher den aktive branch.
	if [ "$branch" = "main" ] && ! printf '%s' "$push_part" | grep -Eq 'push[[:space:]]+(-[^[:space:]]+[[:space:]]+)*[^-[:space:]][^[:space:]]*[[:space:]]+[^-[:space:]]'; then
		block "push fra main er ikke tilladt."
	fi
fi

exit 0
