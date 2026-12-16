.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara981 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara981 demo

grafico:
	./bin/ara981 grafico assets/grafico.svg

serve:
	./bin/ara981 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara981 grafico /tmp/ara981-grafico-check.svg
	diff assets/grafico.svg /tmp/ara981-grafico-check.svg
	./bin/ara981 demo > /dev/null
	./bin/ara981 balanco exemplo/planta.json > /dev/null

clean:
	rm -rf node_modules dist
