// SKYWALL Sensor Fusion Example (Go)
// Lightweight concurrent fusion of RF + acoustic streams
package main

import (
	"fmt"
	"sync"
	"time"
)

type Reading struct {
	Source string
	Data   string
	Time   time.Time
}

func fuse(rf, acoustic <-chan Reading, out chan<- string, wg *sync.WaitGroup) {
	defer wg.Done()
	for {
		select {
		case r := <-rf:
			out <- fmt.Sprintf("RF fusion: %s @ %s", r.Data, r.Time.Format(time.RFC3339))
		case a := <-acoustic:
			out <- fmt.Sprintf("Acoustic fusion: %s @ %s", a.Data, a.Time.Format(time.RFC3339))
		case <-time.After(2 * time.Second):
			return
		}
	}
}

func main() {
	rf := make(chan Reading, 1)
	acoustic := make(chan Reading, 1)
	out := make(chan string, 4)
	var wg sync.WaitGroup
	wg.Add(1)
	go fuse(rf, acoustic, out, &wg)

	rf <- Reading{"rf", "2.4ghz_ofdm", time.Now()}
	acoustic <- Reading{"acoustic", "high_pitch_quad", time.Now()}

	go func() {
		wg.Wait()
		close(out)
	}()

	for msg := range out {
		fmt.Println(msg)
	}
}
