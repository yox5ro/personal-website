export default function Profile() {
	return (
		<main className="profile">
			<div className="profile-shell">
				<header>
					<h1>Yoshihiro Koyama</h1>
					<p className="profile-role">Software Engineer · Kyoto, Japan</p>
					<p className="profile-intro">
						Born in Nara and raised in Kyoto, I now work as a web application
						engineer at a SaaS company, where I use Ruby on Rails and Next.js.
						During my time at Kobe University, I studied population genomics.
						Outside of work, I’m into coffee, sake, Japanese alternative rock,
						and lifting weights.
					</p>
					<nav aria-label="Social links">
						<a
							href="https://github.com/yox5ro"
							target="_blank"
							rel="noopener noreferrer"
						>
							GitHub ↗
						</a>
						<a
							href="https://x.com/yox5ro"
							target="_blank"
							rel="noopener noreferrer"
						>
							X (formerly Twitter) ↗
						</a>
						<a
							href="https://www.linkedin.com/in/yox5ro/"
							target="_blank"
							rel="noopener noreferrer"
						>
							LinkedIn ↗
						</a>
					</nav>
				</header>
				<section>
					<h2>Publications</h2>
					<ul>
						<li>
							<a
								href="https://doi.org/10.2183/pjab.101.023"
								target="_blank"
								rel="noopener noreferrer"
							>
								<i>f</i>
								<sub>4</sub>-statistics-based ancestry profiling and
								convolutional neural network phenotyping shed new light on the
								structure of genetic and spike shape diversity in{" "}
								<i>Aegilops tauschii</i> Coss. ↗
							</a>
							<small>Koyama, Y., Nasu, M., &amp; Matsuoka, Y.</small>
							<small>Proceedings of the Japan Academy, Series B · 2025</small>
						</li>
						<li>
							<a
								href="https://doi.org/10.1007/s10722-025-02438-4"
								target="_blank"
								rel="noopener noreferrer"
							>
								Accessions of the genetically distinct TauL3 lineage of{" "}
								<i>Aegilops tauschii</i> Coss. from newly identified habitats in
								Armenia, Azerbaijan, and Iran. ↗
							</a>
							<small>
								Koyama, Y., Tanaka, H., Sato, K., Tsujimoto, H., &amp; Matsuoka,
								Y.
							</small>
							<small>Genetic Resources and Crop Evolution · 2025</small>
						</li>
					</ul>
				</section>
			</div>
		</main>
	);
}
