turf
	red_floor
		icon = 'black floor.dmi'

	Kami_Floor
		icon = 'ktile.dmi'

	k1
		icon='k1.dmi'

	k2
		icon='k2.dmi'

	k3
		icon='k3.dmi'

	k4
		icon='k4.dmi'
		density=1

	k5
		icon='k5.dmi'
		density=1

	k6
		icon='k6.dmi'

	k7
		icon='k7.dmi'

	k8
		icon='k8.dmi'

	k9
		icon='k9.dmi'
		density=1

	k10
		icon='k10.dmi'
		density=1

	k11
		icon='k11.dmi'
		density=1

	k12
		icon='k12.dmi'
		density=1

	k13
		icon='k13.dmi'

	k14
		icon='k14.dmi'

	k15
		icon='k15.dmi'

	k16
		icon='k16.dmi'
		density=1

	k17
		icon='k17.dmi'
		density=1

	k18
		icon='k18.dmi'
		density=1

	k19
		icon='k19.dmi'
		density=1

	k20
		icon='k20.dmi'

	k21
		icon='k21.dmi'

	k22
		icon='k22.dmi'

	k23
		icon='k23.dmi'
		density=1

	k24
		icon='k24.dmi'
		density=1

	k25
		icon='k25.dmi'
		density=1

	k26
		icon='k26.dmi'
		density=1

	k27
		icon='k27.dmi'

	k28
		icon='k28.dmi'

	k29
		icon='k29.dmi'

	k30
		icon='k30.dmi'
		density=1

	k31
		icon='k31.dmi'
		density=1

	k32
		icon='k32.dmi'
		density=1

	k33
		icon='k33.dmi'
		density=1

	k34
		icon='k34.dmi'

	k35
		icon='k35.dmi'

	k36
		icon='k36.dmi'

	k37
		icon='k37.dmi'
		density=1

	k38
		icon='k38.dmi'
		density=1

	k39
		icon='k39.dmi'
		density=1
		layer=8

	k40
		icon='k40.dmi'
		density=1
		layer=8

	k41
		icon='k41.dmi'
		layer=8

	k42
		icon='k42.dmi'
		layer=8

	k43
		icon='k43.dmi'
		layer=8

	k44
		icon='k44.dmi'
		density=1
		layer=8

	k45
		icon='k45.dmi'
		density=1
		layer=8

	k46
		icon='k46.dmi'
		density=1
		layer=8

	k47
		icon='k47.dmi'
		density=1
		layer=8

	k48
		icon='k48.dmi'
		layer=8

	k49
		icon='k49.dmi'
		layer=8

	k50
		icon='k50.dmi'
		layer=8

	k51
		icon='k51.dmi'
		density=1
		layer=8

	k52
		icon='k52.dmi'
		density=1
		layer=8

	k53
		icon='k53.dmi'
		density=1
		layer=8

	k54
		icon='k54.dmi'
		density=1
		layer=8

	k55
		icon='k55.dmi'
		layer=8

	k56
		icon='k56.dmi'
		layer=8

	k57
		icon='k57.dmi'
		layer=8

	k58
		icon='k58.dmi'
		density=1
		layer=8

	k59
		icon='k59.dmi'
		density=1
		layer=8

	k60
		icon='k60.dmi'
		density=1

	k61
		icon='k61.dmi'
		density=1

	gray
		icon='gray.dmi'

	door1
		icon='door1.dmi'
		density=1
		Click()
			set src in oview(1)
			switch(input("Leave the Hyperbolic Time Chamber?","Leave?")in list ("Yes","No"))
				if("Yes")
					usr.loc=locate(22,31,1)
					usr.nofly = 0
					usr.no = 1
				if("No")
					usr << "Ok."

	door2
		icon='door2.dmi'
		layer=8

	clouds
		icon='clouds.dmi'
		density = 1

	Snake_Way
		icon='stone.dmi'

	King_Kais
		icon = 'kais.dmi'
		var/die = "1d36"
		var/die2 = "1d12"
		Click()
			A
			var/a = roll(die)
			if(a <= 13)
				goto A
			var/b = roll(die2)
			usr.loc = locate(a-13,b,3)

	Speed_Limit
		icon = 'speed limit.dmi'
		density = 1

	pole
		icon = 'pole.dmi'
		density = 1

	grass
		icon = 'grass.dmi'

	grass2
		icon = 'grass.dmi'
		icon_state = "2"

	sand
		icon = 'sand.dmi'

	sand2
		icon = 'sand.dmi'
		icon_state = "2"

	sand3
		icon = 'sand.dmi'
		icon_state = "3"

	black
		icon = 'black.dmi'
		density=1

	road
		icon = 'road.dmi'

	rock
		icon = 'rock.dmi'
		density = 1

	rock1
		icon = 'rock.dmi'

	tree1
		icon = 'tree.dmi'
		icon_state = "1"
		density = 1

	tree2
		icon = 'tree.dmi'
		icon_state = "2"
		density = 1

	tree3
		icon = 'tree.dmi'
		icon_state = "3"
		density = 1

	tree4
		icon = 'tree.dmi'
		icon_state = "4"
		density = 1

	tree5
		icon = 'tree.dmi'
		icon_state = "3"

	tree6
		icon = 'tree.dmi'
		icon_state = "4"

	tree7
		icon = 'tree.dmi'
		icon_state = "1"

	tree8
		icon = 'tree.dmi'
		icon_state = "2"

	kami_pole
		icon = 'kami pole.dmi'

	kami_pole2
		icon = 'kami pole.dmi'
		density = 1

	kami_pole3
		icon = 'kami pole.dmi'
		layer = 8

	h2_0
		icon = 'h2 0.dmi'

	h2_1
		icon = 'h2 1.dmi'

	h2_2
		icon = 'h2 2.dmi'
		density = 1

	h2_3
		icon = 'h2 3.dmi'
		density = 1

	water
		icon = 'water.dmi'
		density = 1

	water2
		icon = 'water.dmi'

	lo1
		icon = 'lo1.dmi'

	lo2
		icon = 'lo2.dmi'

	lo3
		icon = 'lo3.dmi'

	lo4
		icon = 'lo4.dmi'

	lo5
		icon = 'lo5.dmi'

	lo6
		icon = 'lo6.dmi'

	lo7
		icon = 'lo7.dmi'

	lo8
		icon = 'lo8.dmi'

	lo9
		icon = 'lo9.dmi'

	lo10
		icon = 'lo10.dmi'

	lo11
		icon = 'lo11.dmi'

	lo12
		icon = 'lo12.dmi'

	lo13
		icon = 'lo13.dmi'

	lo14
		icon = 'lo14.dmi'

	lo15
		icon = 'lo15.dmi'

	sky
		icon = 'sky.dmi'
		density = 1

	ladder1
		icon = 'ladder.dmi'
		icon_state = "1"

	ladder2
		icon = 'ladder.dmi'
		icon_state = "2"

	ladder3
		icon = 'ladder.dmi'
		icon_state = "3"

	dirt
		icon = 'dirt.dmi'

	spillar1
		icon = 'spillar1.dmi'
		name = "Snake Way"
		density = 1

	spillar2
		icon = 'spillar2.dmi'
		name = "Snake Way"
		density = 1

	canyon1
		icon = 'canyon1.dmi'
		name = "Canyon wall"
		density = 1

	canyon2
		icon = 'canyon2.dmi'
		name = "Canyon wall"
		density = 1

	canyonside1
		icon = 'canyon.dmi'
		icon_state = "3"
		name = "Canyon floor"

	canyonside2
		icon = 'canyon.dmi'
		icon_state = "4"
		name = "Canyon floor"

	canyonside3
		icon = 'canyon.dmi'
		icon_state = "3"
		name = "Canyon floor"
		density = 1

	canyonside4
		icon = 'canyon.dmi'
		icon_state = "4"
		name = "Canyon floor"
		density = 1

	canyonf
		icon = 'canyon.dmi'
		name = "Canyon floor"

	canyonf1
		icon = 'canyon.dmi'
		icon_state = "1"
		name = "Canyon floor"

	canyonf2
		icon = 'canyon.dmi'
		name = "Canyon floor"
		icon_state = "2"

	canyonf3
		icon = 'canyon.dmi'
		icon_state = "5"
		name = "Canyon floor"
		density = 1

	canyonf4
		icon = 'canyon.dmi'
		name = "Canyon floor"
		icon_state = "6"
		density = 1

	canyonr
		icon = 'canyonrock.dmi'
		name = "Canyon wall"
		icon_state = ""
		density = 1

	canyonr2
		icon = 'canyonrock.dmi'
		name = "Canyon wall"
		icon_state = "2"
		density = 1

	cave
		icon = 'cave.dmi'
		name = "Cave"

	crater1
		icon = 'crater.dmi'
		icon_state = "1"
		name = "Mysterious crater"

	crater2
		icon = 'crater.dmi'
		icon_state = "2"
		name = "Mysterious crater"

	crater3
		icon = 'crater.dmi'
		icon_state = "3"
		name = "Mysterious crater"

	crater4
		icon = 'crater.dmi'
		icon_state = "4"
		name = "Mysterious crater"
