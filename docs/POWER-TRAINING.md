# Source parity: power and AP
Original Drive files Verbs - Power.dm (1yvceytW8RvgbRr8TctkquAOyduMdgUGp) and Verbs - Training.dm (1nS3jALt-LuGfslz4OwgQ8T0qnA-7yfol).
AP +1/+5 caps: current Hp level*20, other stats level*10; Hp also increments MaxHp. Preserve current-Hp cap.
Kaioken doubles four stats; revert divides and clamps. SS quadruples; USS strength x8. Rage x3 and Pride x1.5 share original rage flag. Charge starts 1/10, subsequent rounded x1.5/x1.2. Base charge may stall with floor rounding; do not silently fix. Mastery drain bands extracted, not scheduled. Revert procedures, animation, sleeps, verb permissions and exact charge loop edge cases remain pending. No runtime verification yet.
